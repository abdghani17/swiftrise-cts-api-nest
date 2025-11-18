import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { ClsService } from 'nestjs-cls';
import { JwtService } from '../services/jwt.service';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(
    private jwtService: JwtService,
    private cls: ClsService,
  ) {}

  async use(req: Request, res: Response, next: NextFunction) {
    const token = req.headers['authorization'] as string;

    if (!token) {
      throw new UnauthorizedException('Authorization token is required');
    }

    try {
      const cleanToken = token.replace(/^Bearer\s+/, '');
      const payload = await this.jwtService.verifyToken(cleanToken);

      req.userPayload = payload;
      // Set user payload and request info to CLS context
      this.cls.set('userPayload', payload);
      this.cls.set('ipAddress', req.ip || req.socket.remoteAddress || null);
      this.cls.set('userAgent', req.headers['user-agent'] || null);

      next();
    } catch (error) {
      throw new UnauthorizedException(
        error instanceof Error ? error.message : '',
      );
    }
  }
}
