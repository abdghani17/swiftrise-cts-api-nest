import { ApiProperty } from '@nestjs/swagger';

export class UtilityHealthcheckDto {
  @ApiProperty()
  database_name!: string;

  @ApiProperty()
  database_status!: string;

  @ApiProperty()
  redis_status!: string;

  @ApiProperty()
  timestamp!: string;

  @ApiProperty()
  service!: string;
}
