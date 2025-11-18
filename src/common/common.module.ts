import {
  Global,
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { WinstonModule } from 'nest-winston';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { CacheModule } from '@nestjs/cache-manager';
import { TypeOrmModule } from '@nestjs/typeorm';
import { APP_FILTER, APP_GUARD } from '@nestjs/core';

import { JwtService } from './services/jwt.service';
import { RedisService } from './services/redis.service';

import { ErrorFilter } from './filters/error.filter';
import { PermissionGuard } from './guards/permission.guard';

import { AuthMiddleware } from './middlewares/auth.middleware';

import { winstonConfig } from '../config/winston.config';
import { getJwtConfig } from '../config/jwt.config';
import { getCacheConfig } from '../config/cache.config';
import { getThrottlerConfig } from '../config/throttler.config';
import { getDatabaseConfig } from '../config/database.config';
import { AttachmentController } from 'src/v1/attachment/attachment.controller';
import { AuditLogSubscriber } from './subscribers/audit-log.subscriber';

@Global()
@Module({
  imports: [
    // Winston Logger
    WinstonModule.forRoot(winstonConfig),

    // Config Module
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // JWT Module
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: getJwtConfig,
      inject: [ConfigService],
    }),

    // Cache Module (Redis)
    CacheModule.registerAsync({
      isGlobal: true,
      useFactory: getCacheConfig,
    }),

    // Throttler Module (Rate Limiting)
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: getThrottlerConfig,
      inject: [ConfigService],
    }),

    // TypeORM Module
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: getDatabaseConfig,
      inject: [ConfigService],
    }),
  ],
  providers: [
    // Services
    JwtService,
    RedisService,

    // Subscribers
    AuditLogSubscriber,

    // Global Error Filter
    {
      provide: APP_FILTER,
      useClass: ErrorFilter,
    },

    // Global Guards
    {
      provide: APP_GUARD,
      useClass: PermissionGuard,
    },
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
  exports: [JwtService, RedisService],
})
export class CommonModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthMiddleware)
      .exclude(
        { path: '/api/v1/utilities/ping', method: RequestMethod.GET },
        { path: '/api/v1/utilities/healthcheck', method: RequestMethod.GET },
      )
      .forRoutes(AttachmentController);
  }
}
