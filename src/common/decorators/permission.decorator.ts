import { SetMetadata } from '@nestjs/common';

export interface Permission {
  module: string;
  action: string;
}

export const RequirePermission = (module: string, action: string) =>
  SetMetadata('permission', { module, action });
