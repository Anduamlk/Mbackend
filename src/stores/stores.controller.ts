import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Patch, 
  Param, 
  Delete, 
  Query, 
  UseGuards, 
  HttpStatus,
  HttpCode
} from '@nestjs/common';
import { 
  ApiTags, 
  ApiOperation, 
  ApiResponse, 
  ApiBearerAuth, 
  ApiParam, 
  ApiQuery 
} from '@nestjs/swagger';
import { StoresService } from './stores.service';
import { CreateStoreDto } from './dto/create-store.dto';
import { UpdateStoreDto } from './dto/update-store.dto';
import { StoreQueryDto } from './dto/store-query.dto';

@ApiTags('stores')
@Controller('stores')
// @ApiBearerAuth()
// @UseGuards(JwtAuthGuard)
export class StoresController {
  constructor(private readonly storesService: StoresService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new store' })
  @ApiResponse({ status: 201, description: 'Store created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 404, description: 'Store head not found' })
  async create(@Body() createStoreDto: CreateStoreDto) {
    const store = await this.storesService.create(createStoreDto);
    return {
      success: true,
      message: 'Store created successfully',
      data: store,
    };
  }

  @Get()
  @ApiOperation({ summary: 'Get all stores' })
  @ApiQuery({ type: StoreQueryDto })
  @ApiResponse({ status: 200, description: 'Stores retrieved successfully' })
  async findAll(@Query() query: StoreQueryDto) {
    const { stores, meta } = await this.storesService.findAll(query);
    return {
      success: true,
      message: 'Stores retrieved successfully',
      data: stores,
      meta,
    };
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get stores by user ID' })
  @ApiParam({ name: 'userId', description: 'User ID' })
  @ApiResponse({ status: 200, description: 'Stores retrieved successfully' })
  async getUserStores(@Param('userId') userId: string) {
    const stores = await this.storesService.getStoresByUser(userId);
    return {
      success: true,
      message: 'User stores retrieved successfully',
      data: stores,
    };
  }

  @Get('statistics')
  @ApiOperation({ summary: 'Get store statistics' })
  @ApiResponse({ status: 200, description: 'Statistics retrieved successfully' })
  async getStatistics() {
    const statistics = await this.storesService.getStatistics();
    return {
      success: true,
      message: 'Statistics retrieved successfully',
      data: statistics,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get store by ID' })
  @ApiParam({ name: 'id', description: 'Store ID' })
  @ApiResponse({ status: 200, description: 'Store retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Store not found' })
  async findOne(@Param('id') id: string) {
    const store = await this.storesService.findOne(id);
    return {
      success: true,
      message: 'Store retrieved successfully',
      data: store,
    };
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update store' })
  @ApiParam({ name: 'id', description: 'Store ID' })
  @ApiResponse({ status: 200, description: 'Store updated successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 404, description: 'Store not found' })
  async update(
    @Param('id') id: string,
    @Body() updateStoreDto: UpdateStoreDto,
  ) {
    const store = await this.storesService.update(id, updateStoreDto);
    return {
      success: true,
      message: 'Store updated successfully',
      data: store,
    };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete store' })
  @ApiParam({ name: 'id', description: 'Store ID' })
  @ApiResponse({ status: 204, description: 'Store deleted successfully' })
  @ApiResponse({ status: 404, description: 'Store not found' })
  async remove(@Param('id') id: string) {
    await this.storesService.remove(id);
    return {
      success: true,
      message: 'Store deleted successfully',
    };
  }

  @Patch(':id/activate')
  @ApiOperation({ summary: 'Activate store' })
  @ApiParam({ name: 'id', description: 'Store ID' })
  @ApiResponse({ status: 200, description: 'Store activated successfully' })
  @ApiResponse({ status: 404, description: 'Store not found' })
  async activate(@Param('id') id: string) {
    const store = await this.storesService.update(id, { isActive: true });
    return {
      success: true,
      message: 'Store activated successfully',
      data: store,
    };
  }

  @Patch(':id/deactivate')
  @ApiOperation({ summary: 'Deactivate store' })
  @ApiParam({ name: 'id', description: 'Store ID' })
  @ApiResponse({ status: 200, description: 'Store deactivated successfully' })
  @ApiResponse({ status: 404, description: 'Store not found' })
  async deactivate(@Param('id') id: string) {
    const store = await this.storesService.update(id, { isActive: false });
    return {
      success: true,
      message: 'Store deactivated successfully',
      data: store,
    };
  }

  // Remove zone-related endpoints like createZone, getStoreZones
}