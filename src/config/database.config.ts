import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { createDataSourceOptions } from '../database/data-source';

export const getDatabaseConfig = (
  configService: ConfigService,
): TypeOrmModuleOptions => ({
  ...createDataSourceOptions(configService),
  // NestJS-specific options
  retryAttempts: 3,
  retryDelay: 3000,
});
