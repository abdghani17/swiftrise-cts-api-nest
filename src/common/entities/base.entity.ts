import { PrimaryGeneratedColumn } from 'typeorm';
import { TimestampEntity } from './timestamp.entity';

export class BaseIdEntity extends TimestampEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: bigint;
}

export class BaseUuidEntity extends TimestampEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;
}
