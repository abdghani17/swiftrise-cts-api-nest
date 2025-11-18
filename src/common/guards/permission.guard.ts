import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';

interface Permission {
  module: string;
  action: string;
}

interface UserAccess {
  [module: string]: string[];
}

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const permission = this.reflector.get<Permission>(
      'permission',
      context.getHandler(),
    );

    if (!permission) {
      return true;
    }

    const request = context.switchToHttp().getRequest<Request>();
    const userPayload = request.userPayload;
    const rawAccess = userPayload?.user?.access;

    const isAdministrator = userPayload?.user?.is_administrator;
    if (isAdministrator) {
      return true;
    }

    if (
      !rawAccess ||
      typeof rawAccess !== 'object' ||
      Array.isArray(rawAccess)
    ) {
      throw new ForbiddenException(
        `You do not have permission to perform this action`,
      );
    }

    const access = rawAccess as UserAccess;
    const hasPermission = access[permission.module]?.includes(
      permission.action,
    );

    if (!hasPermission) {
      throw new ForbiddenException(
        `You do not have permission to perform this action`,
      );
    }

    return true;
  }
}
