import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';

@Injectable()
export class InternalServiceGuard implements CanActivate {
  constructor(private configService: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();

    const internalToken = request.headers['x-internal-token'] as string;

    if (!internalToken) {
      throw new UnauthorizedException('Internal token is required');
    }

    const expectedToken = this.configService.get<string>(
      'INTERNAL_SERVICE_TOKEN',
    );

    if (!expectedToken) {
      throw new UnauthorizedException('Internal service token not configured');
    }

    if (internalToken !== expectedToken) {
      throw new UnauthorizedException('Invalid internal token');
    }

    return true;
  }
}
