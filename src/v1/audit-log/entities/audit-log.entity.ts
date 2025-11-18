import { BaseIdEntity } from 'src/common/entities/base.entity';
import { Entity, Column } from 'typeorm';

@Entity('audit_logs')
export class AuditLog extends BaseIdEntity {
  @Column({
    name: 'user_id',
    type: 'varchar',
    length: 255,
  })
  userId!: string;

  @Column({
    type: 'varchar',
    length: 255,
  })
  event!: string;

  @Column({
    name: 'table_name',
    type: 'varchar',
    length: 255,
  })
  tableName!: string;

  @Column({
    name: 'record_id',
    type: 'varchar',
    length: 255,
  })
  recordId!: string;

  @Column({
    name: 'old_values',
    type: 'longtext',
    nullable: true,
  })
  oldValues!: string | null;

  @Column({
    name: 'new_values',
    type: 'longtext',
    nullable: true,
  })
  newValues!: string | null;

  @Column({
    name: 'ip_address',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  ipAddress!: string | null;

  @Column({
    name: 'user_agent',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  userAgent!: string | null;
}
