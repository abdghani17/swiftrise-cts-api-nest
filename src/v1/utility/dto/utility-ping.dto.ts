import { ApiProperty } from '@nestjs/swagger';

export class UtilityPingDto {
  @ApiProperty()
  message!: string;

  @ApiProperty()
  timestamp!: string;

  @ApiProperty()
  service!: string;

  @ApiProperty()
  version!: string;
}
