import { BaseIdEntity } from 'src/common/entities/base.entity';
import { Entity, Column, Index } from 'typeorm';

@Entity('attachments')
export class Attachment extends BaseIdEntity {
  @Index('attachments_name_unique', { unique: true })
  @Column({ type: 'varchar', length: 255 })
  name!: string;
}
