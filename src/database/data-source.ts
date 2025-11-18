import { DataSource, DataSourceOptions } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { APP_TIMEZONE } from 'src/common/constants/app.constant';

export const createDataSourceOptions = (
  configService?: ConfigService,
): DataSourceOptions => {
  const getConfig = <T>(key: string, defaultValue: T): T => {
    if (configService) {
      return configService.get<T>(key, defaultValue);
    }
    const value = process.env[key];
    if (typeof defaultValue === 'number') {
      return (value ? parseInt(value) : defaultValue) as T;
    }
    if (typeof defaultValue === 'boolean') {
      return (value === 'true') as T;
    }
    return (value || defaultValue) as T;
  };

  return {
    type: getConfig('DB_TYPE', 'mysql'),
    host: getConfig('DB_HOST', 'localhost'),
    port: getConfig('DB_PORT', 3306),
    username: getConfig('DB_USERNAME', 'root'),
    password: getConfig('DB_PASSWORD', ''),
    database: getConfig('DB_DATABASE', 'machinery-hub-service'),
    entities: [__dirname + '/../**/*.entity{.ts,.js}'],
    migrations: [__dirname + '/migrations/*{.ts,.js}'],
    migrationsTableName: getConfig('DB_MIGRATIONS_TABLE', 'typeorm_migrations'),
    synchronize: false,
    logging: getConfig('NODE_ENV', 'development') === 'development',
    timezone: APP_TIMEZONE // Use constant for timezone UTC,
  };
};

export const AppDataSource = new DataSource(createDataSourceOptions());
