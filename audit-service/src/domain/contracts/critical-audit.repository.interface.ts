export abstract class ICriticalAuditRepository {
  abstract save(audit: any): Promise<void>;
  abstract findLatestByEntity(entityType: string, entityId: string): Promise<any>;
  abstract findByEntity(entityType: string, entityId: string): Promise<any[]>;
}
