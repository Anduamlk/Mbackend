// stores/stores.service.ts
import { Injectable, NotFoundException, InternalServerErrorException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, FindOptionsWhere } from 'typeorm';
import { Store } from './entities/store.entity';
import { CreateStoreDto } from './dto/create-store.dto';
import { UpdateStoreDto } from './dto/update-store.dto';
import { StoreQueryDto } from './dto/store-query.dto';

@Injectable()
export class StoresService {
  private readonly logger = new Logger(StoresService.name);

  constructor(
    @InjectRepository(Store)
    private readonly storeRepository: Repository<Store>,
  ) {}

  async create(createStoreDto: CreateStoreDto): Promise<Store> {
    try {
      this.logger.log('Creating store with data:', JSON.stringify(createStoreDto, null, 2));
      
      // TEMPORARY: Skip user validation for testing
      // Simply create the store with the provided data
      const store = this.storeRepository.create({
        ...createStoreDto,
        // Ensure isActive has a default value
        isActive: createStoreDto.isActive !== undefined ? createStoreDto.isActive : true,
      });

      this.logger.log('Store entity created, saving to database...');
      const savedStore = await this.storeRepository.save(store);
      
      this.logger.log(`✅ Store created successfully with ID: ${savedStore.id}`);
      this.logger.log('Saved store:', JSON.stringify(savedStore, null, 2));
      
      return savedStore;
    } catch (error: unknown) { // Added type annotation
      this.logger.error('❌ Failed to create store:', error);
      
      // Provide more detailed error message
      const errorMessage = error instanceof Error ? error.message : 'Unknown database error';
      const errorStack = error instanceof Error ? error.stack : 'No stack trace';
      
      this.logger.error('Error stack:', errorStack);
      
      throw new InternalServerErrorException(
        `Failed to create store: ${errorMessage}. ` +
        `Check if database table exists and all required fields are provided.`
      );
    }
  }

  async findAll(query: StoreQueryDto): Promise<{ stores: Store[]; meta: any }> {
    try {
      const {
        search,
        type,
        city,
        state,
        country,
        isActive,
        storeHeadId,
        page = 1,
        limit = 10,
        sortBy = 'createdAt',
        sortOrder = 'DESC',
      } = query;

      const skip = (page - 1) * limit;
      const where: FindOptionsWhere<Store> = {};

      if (search) {
        where.name = Like(`%${search}%`);
      }

      if (type) {
        where.type = type;
      }

      if (city) {
        where.city = Like(`%${city}%`);
      }

      if (state) {
        where.state = Like(`%${state}%`);
      }

      if (country) {
        where.country = Like(`%${country}%`);
      }

      if (isActive !== undefined) {
        where.isActive = isActive;
      }

      if (storeHeadId) {
        where.storeHeadId = storeHeadId;
      }

      const [stores, total] = await this.storeRepository.findAndCount({
        where,
        order: { [sortBy]: sortOrder },
        skip,
        take: limit,
      });

      const totalPages = Math.ceil(total / limit);

      return {
        stores,
        meta: {
          page,
          limit,
          total,
          totalPages,
          hasNextPage: page < totalPages,
          hasPreviousPage: page > 1,
        },
      };
    } catch (error: unknown) {
      this.logger.error('Failed to fetch stores:', error);
      throw new InternalServerErrorException('Failed to fetch stores');
    }
  }

  async findOne(id: string): Promise<Store> {
    try {
      const store = await this.storeRepository.findOne({
        where: { id },
      });

      if (!store) {
        throw new NotFoundException(`Store with ID ${id} not found`);
      }

      return store;
    } catch (error: unknown) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to fetch store');
    }
  }

  async update(id: string, updateStoreDto: UpdateStoreDto): Promise<Store> {
    try {
      const store = await this.findOne(id);

      // Update store
      Object.assign(store, updateStoreDto);

      return await this.storeRepository.save(store);
    } catch (error: unknown) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to update store');
    }
  }

  async remove(id: string): Promise<void> {
    try {
      const store = await this.findOne(id);
      
      // Soft delete by setting isActive to false
      store.isActive = false;
      
      await this.storeRepository.save(store);
    } catch (error: unknown) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to delete store');
    }
  }

  async getStatistics(): Promise<any> {
    try {
      const totalStores = await this.storeRepository.count();
      const activeStores = await this.storeRepository.count({ where: { isActive: true } });
      
      const capacityResult = await this.storeRepository
        .createQueryBuilder('store')
        .select('SUM(store.totalCapacity)', 'totalCapacity')
        .getRawOne();

      const storesByType = await this.storeRepository
        .createQueryBuilder('store')
        .select('store.type', 'type')
        .addSelect('COUNT(*)', 'count')
        .groupBy('store.type')
        .getRawMany();

      const typeMap = storesByType.reduce((acc: Record<string, number>, curr: any) => {
        acc[curr.type] = parseInt(curr.count);
        return acc;
      }, {});

      return {
        totalStores,
        activeStores,
        totalCapacity: parseFloat(capacityResult?.totalCapacity) || 0,
        storesByType: typeMap,
      };
    } catch (error: unknown) {
      this.logger.error('Failed to fetch statistics:', error);
      throw new InternalServerErrorException('Failed to fetch statistics');
    }
  }

  async getStoresByUser(userId: string): Promise<Store[]> {
    try {
      return await this.storeRepository.find({
        where: { storeHeadId: userId },
        order: { createdAt: 'DESC' }
      });
    } catch (error: unknown) {
      this.logger.error('Failed to fetch user stores:', error);
      throw new InternalServerErrorException('Failed to fetch user stores');
    }
  }
}