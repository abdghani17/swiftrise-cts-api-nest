import { Inject, Injectable } from '@nestjs/common';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { ConfigService } from '@nestjs/config';
import { Logger } from 'winston';
import { DataSource } from 'typeorm';
import { getCurrent } from 'src/helpers/datetime.helper';
import { RedisService } from 'src/common/services/redis.service';
import { UtilityPingDto } from './dto/utility-ping.dto';
import { UtilityHealthcheckDto } from './dto/utility-healthcheck.dto';

@Injectable()
export class UtilityService {
  constructor(
    @Inject(WINSTON_MODULE_PROVIDER) private logger: Logger,
    private readonly configService: ConfigService,
    private readonly dataSource: DataSource,
    private readonly redisService: RedisService,
  ) {}

  ping(): UtilityPingDto {
    const appName = this.configService.get<string>('APP_NAME');
    const version = this.configService.get<string>('APP_VERSION');
    return {
      message: 'Pong',
      timestamp: getCurrent(),
      service: appName ?? 'Not defined',
      version: version ?? 'Not defined',
    };
  }

  async healthcheck(): Promise<UtilityHealthcheckDto> {
    const appName = this.configService.get<string>('APP_NAME');
    const databaseName = this.configService.get<string>('DB_DATABASE');

    // Run health checks in parallel
    const [databaseResult, redisResult] = await Promise.allSettled([
      this.checkDatabase(),
      this.checkRedis(),
    ]);

    const databaseStatus =
      databaseResult.status === 'fulfilled' && databaseResult.value;
    const redisStatus = redisResult.status === 'fulfilled' && redisResult.value;

    return {
      database_name: databaseName ?? 'Not defined',
      database_status: databaseStatus ? 'OK' : 'DOWN',
      redis_status: redisStatus ? 'OK' : 'DOWN',
      timestamp: getCurrent(),
      service: appName ?? 'Not defined',
    };
  }

  private async checkDatabase(): Promise<boolean> {
    try {
      await this.dataSource.query('SELECT 1');
      return this.dataSource.isInitialized;
    } catch (error) {
      this.logger.error('Database health check failed:', error);
      return false;
    }
  }

  private async checkRedis(): Promise<boolean> {
    try {
      return await this.redisService.ping();
    } catch (error) {
      this.logger.error('Redis health check failed:', error);
      return false;
    }
  }
}
