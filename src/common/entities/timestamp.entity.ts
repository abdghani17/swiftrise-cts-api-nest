import { BeforeInsert, BeforeUpdate, Column } from 'typeorm';

export class TimestampEntity {
  @Column({ name: 'created_at', type: 'timestamp', nullable: true })
  createdAt!: Date;

  @Column({ name: 'updated_at', type: 'timestamp', nullable: true })
  updatedAt!: Date;

  @BeforeInsert()
  setCreatedAt() {
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  @BeforeUpdate()
  setUpdatedAt() {
    this.updatedAt = new Date();
  }
}
