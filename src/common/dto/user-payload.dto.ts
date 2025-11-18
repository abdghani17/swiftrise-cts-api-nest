import { ApiProperty } from '@nestjs/swagger';

export class UserAccessPermissions {
  [module: string]: string[];
}

export class AuthenticatedUserDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  name!: string;

  @ApiProperty()
  department_name!: string;

  @ApiProperty()
  mpa_entity_name!: string;

  @ApiProperty()
  access_level_id!: number;

  @ApiProperty()
  region_id!: number;

  @ApiProperty()
  region_name!: string;

  @ApiProperty()
  is_administrator!: number;

  @ApiProperty()
  force_password_change!: number;

  @ApiProperty()
  is_assigned_only!: number;

  @ApiProperty({ type: UserAccessPermissions })
  access!: UserAccessPermissions;
}

export class UserPayloadDto {
  @ApiProperty({ type: AuthenticatedUserDto })
  user!: AuthenticatedUserDto;

  @ApiProperty()
  service!: string;

  @ApiProperty()
  exp!: number;
}
