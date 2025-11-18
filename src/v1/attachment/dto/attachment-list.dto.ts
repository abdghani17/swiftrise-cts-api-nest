import { ApiProperty } from '@nestjs/swagger';

export class AttachmentListItemDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  name!: string;
}

export class AttachmentListDto {
  @ApiProperty({ type: [AttachmentListItemDto] })
  attachments!: AttachmentListItemDto[];
}
