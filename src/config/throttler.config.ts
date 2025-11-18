import { ConfigService } from '@nestjs/config';

export const getThrottlerConfig = (configService: ConfigService) => [
  {
    name: 'short',
    ttl: configService.get<number>('THROTTLE_SHORT_TTL') || 1000,
    limit: configService.get<number>('THROTTLE_SHORT_LIMIT') || 3,
  },
  {
    name: 'medium',
    ttl: configService.get<number>('THROTTLE_MEDIUM_TTL') || 10000,
    limit: configService.get<number>('THROTTLE_MEDIUM_LIMIT') || 20,
  },
  {
    name: 'long',
    ttl: configService.get<number>('THROTTLE_LONG_TTL') || 60000,
    limit: configService.get<number>('THROTTLE_LONG_LIMIT') || 100,
  },
];
