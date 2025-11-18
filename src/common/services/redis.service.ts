import { Injectable, Inject } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { ConfigService } from '@nestjs/config';
import type { Cache } from 'cache-manager';

@Injectable()
export class RedisService {
  private keyPrefix: string;

  constructor(
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
    private configService: ConfigService,
  ) {
    const redisPrefix = this.configService.get<string>('REDIS_PREFIX') || '';
    const cachePrefix = this.configService.get<string>('CACHE_PREFIX') || '';
    this.keyPrefix = redisPrefix + cachePrefix;
  }

  private formatKey(key: string): string {
    return this.keyPrefix ? `${this.keyPrefix}${key}` : key;
  }

  async get<T>(key: string): Promise<T | null> {
    try {
      const formattedKey = this.formatKey(key);
      const result = await this.cacheManager.get<T>(formattedKey);
      return result ?? null;
    } catch (error) {
      console.warn(
        `Redis GET error for key ${key}:`,
        error instanceof Error ? error.message : String(error),
      );
      return null;
    }
  }

  async set<T>(key: string, value: T, ttl?: number): Promise<void> {
    try {
      const formattedKey = this.formatKey(key);
      await this.cacheManager.set(formattedKey, value, ttl);
    } catch (error) {
      console.warn(
        `Redis SET error for key ${key}:`,
        error instanceof Error ? error.message : String(error),
      );
    }
  }

  async del(key: string): Promise<void> {
    try {
      const formattedKey = this.formatKey(key);
      await this.cacheManager.del(formattedKey);
    } catch (error) {
      console.warn(
        `Redis DEL error for key ${key}:`,
        error instanceof Error ? error.message : String(error),
      );
    }
  }

  async ping(): Promise<boolean> {
    try {
      const testKey = this.formatKey('_health_check_');
      await this.cacheManager.set(testKey, 'ok', 5000);
      const result = await this.cacheManager.get(testKey);
      await this.cacheManager.del(testKey);
      return result === 'ok';
    } catch (error) {
      console.warn(
        'Redis PING error:',
        error instanceof Error ? error.message : String(error),
      );
      return false;
    }
  }
}
