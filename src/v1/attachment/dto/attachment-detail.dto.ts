import { ApiProperty } from '@nestjs/swagger';

export class AttachmentDetailItemDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  name!: string;
}

export class AttachmentDetailDto {
  @ApiProperty({ type: [AttachmentDetailItemDto] })
  attachment!: AttachmentDetailItemDto;
}
