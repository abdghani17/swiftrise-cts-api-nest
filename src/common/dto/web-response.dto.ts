import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsObject, IsArray } from 'class-validator';

export class WebResponseDto<T = Record<string, unknown>> {
  @ApiProperty({ example: 'Success' })
  @IsString()
  message!: string;

  @ApiProperty()
  @IsOptional()
  data?: T;

  @ApiProperty({ required: false })
  @IsObject()
  @IsOptional()
  metadata: Record<string, number | boolean> = {};

  @ApiProperty({ required: false })
  @IsArray()
  @IsOptional()
  errors?: (string | Record<string, string>)[];

  constructor(init?: Partial<WebResponseDto<T>>) {
    Object.assign(this, init);
    if (this.data === undefined) this.data = {} as T;
    if (this.errors === undefined) this.errors = [];
    if (this.message === undefined) this.message = '';
    if (this.metadata === undefined) this.metadata = {};
  }
}
