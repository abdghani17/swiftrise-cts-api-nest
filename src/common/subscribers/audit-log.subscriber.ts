import {
  EntitySubscriberInterface,
  EventSubscriber,
  InsertEvent,
  UpdateEvent,
  RemoveEvent,
  DataSource,
} from 'typeorm';
import { ClsServiceManager } from 'nestjs-cls';
import { AuditLog } from 'src/v1/audit-log/entities/audit-log.entity';
import { convertKeysToSnakeCase } from '../utils/case.util';
import { UserPayloadDto } from '../dto/user-payload.dto';

interface EntityWithId {
  id?: bigint | string | number;
}

@EventSubscriber()
export class AuditLogSubscriber implements EntitySubscriberInterface {
  constructor(private dataSource: DataSource) {
    dataSource.subscribers.push(this);
  }

  private getAuditLogRepository() {
    return this.dataSource.getRepository(AuditLog);
  }

  private getRecordId(entity: unknown): string {
    const entityWithId = entity as EntityWithId;
    return entityWithId.id?.toString() ?? 'unknown';
  }

  private serializeEntity(entity: unknown): string {
    return JSON.stringify(convertKeysToSnakeCase(entity), (_, value) =>
      typeof value === 'bigint' ? value.toString() : (value as unknown),
    );
  }

  afterInsert(event: InsertEvent<unknown>): void {
    if (event.metadata.tableName === 'audit_logs') {
      return;
    }

    const cls = ClsServiceManager.getClsService();
    const auditLogRepo = this.getAuditLogRepository();

    setImmediate(() => {
      void (async () => {
        try {
          const auditLog = auditLogRepo.create({
            userId: this.getCurrentUserId() ?? 'system',
            event: 'create',
            tableName: event.metadata.tableName,
            recordId: this.getRecordId(event.entity),
            oldValues: null,
            newValues: this.serializeEntity(event.entity),
            ipAddress: cls?.get<string>('ipAddress') ?? null,
            userAgent: cls?.get<string>('userAgent') ?? null,
          });
          await auditLogRepo.save(auditLog);
        } catch (error) {
          console.error('Failed to save audit log:', error);
        }
      })();
    });
  }

  afterUpdate(event: UpdateEvent<unknown>): void {
    if (event.metadata.tableName === 'audit_logs') {
      return;
    }

    const cls = ClsServiceManager.getClsService();
    const auditLogRepo = this.getAuditLogRepository();

    setImmediate(() => {
      void (async () => {
        try {
          const auditLog = auditLogRepo.create({
            userId: this.getCurrentUserId() ?? 'system',
            event: 'update',
            tableName: event.metadata.tableName,
            recordId: this.getRecordId(event.entity),
            oldValues: event.databaseEntity
              ? this.serializeEntity(event.databaseEntity)
              : null,
            newValues: this.serializeEntity(event.entity),
            ipAddress: cls?.get<string>('ipAddress') ?? null,
            userAgent: cls?.get<string>('userAgent') ?? null,
          });
          await auditLogRepo.save(auditLog);
        } catch (error) {
          console.error('Failed to save audit log:', error);
        }
      })();
    });
  }

  afterRemove(event: RemoveEvent<unknown>): void {
    if (event.metadata.tableName === 'audit_logs') {
      return;
    }

    const cls = ClsServiceManager.getClsService();
    const auditLogRepo = this.getAuditLogRepository();

    setImmediate(() => {
      void (async () => {
        try {
          const auditLog = auditLogRepo.create({
            userId: this.getCurrentUserId() ?? 'system',
            event: 'delete',
            tableName: event.metadata.tableName,
            recordId: this.getRecordId(event.entity),
            oldValues: this.serializeEntity(event.entity),
            newValues: null,
            ipAddress: cls?.get<string>('ipAddress') ?? null,
            userAgent: cls?.get<string>('userAgent') ?? null,
          });
          await auditLogRepo.save(auditLog);
        } catch (error) {
          console.error('Failed to save audit log:', error);
        }
      })();
    });
  }

  private getCurrentUserId(): string | null {
    const cls = ClsServiceManager.getClsService();
    const userPayload = cls?.get<UserPayloadDto>('userPayload');
    return userPayload?.user?.id ?? null;
  }
}
