import { Module, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule, InjectDataSource } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DataSource } from 'typeorm';
import { join } from 'path';

import { StoresModule } from './stores/stores.module';
import { Store } from './stores/entities/store.entity';
import { User } from './users/entities/user.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        // Use connection string if provided
        const databaseUrl = configService.get('DATABASE_URL');
        
        if (databaseUrl) {
          // Parse the URL for TypeORM
          const url = new URL(databaseUrl);
          return {
            type: 'postgres',
            host: url.hostname,
            port: parseInt(url.port) || 5432,
            username: url.username,
            password: url.password,
            database: url.pathname.replace('/', ''),
            entities: [Store, User],
            synchronize: configService.get('TYPEORM_SYNC', 'true') === 'true',
            logging: true,
            ssl: true, // Neon requires SSL
            extra: {
              ssl: {
                rejectUnauthorized: false
              }
            }
          };
        }
        
        // Fallback to SQLite for local development
        return {
          type: 'sqlite',
          database: join(__dirname, '..', 'database.sqlite'),
          entities: [Store, User],
          synchronize: true,
          logging: true,
        };
      },
    }),

    StoresModule,
  ],
})
export class AppModule implements OnModuleInit {
  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async onModuleInit() {
    if (this.dataSource.isInitialized) {
      console.log('Database connection established successfully');
    } else {
      console.error('❌ Database connection NOT established');
    }
  }
}