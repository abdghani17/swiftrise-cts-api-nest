import Keyv from 'keyv';
import KeyvRedis from '@keyv/redis';

export const getCacheConfig = () => {
  const redisEnabled = process.env.REDIS_ENABLED === 'true';
  const redisHost = process.env.REDIS_HOST ?? 'localhost';
  const redisPort = process.env.REDIS_PORT ?? '6379';
  const redisPassword = process.env.REDIS_PASSWORD;
  const redisDb = process.env.REDIS_DB ?? '1';
  const cacheTtl = process.env.CACHE_TTL
    ? Number(process.env.CACHE_TTL)
    : 3600000;

  if (!redisEnabled) {
    return {
      stores: [],
      ttl: cacheTtl,
    };
  }

  // Build Redis URL with optional password
  const redisAuth = redisPassword ? `:${redisPassword}@` : '';
  const redisUrl = `redis://${redisAuth}${redisHost}:${redisPort}/${redisDb}`;

  // Create Keyv Redis store properly
  const keyvRedis = new KeyvRedis(redisUrl);
  const store = new Keyv({ store: keyvRedis });

  return {
    stores: [store],
    ttl: cacheTtl,
  };
};
