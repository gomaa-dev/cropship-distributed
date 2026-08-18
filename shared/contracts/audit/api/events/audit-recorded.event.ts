export class AuditRecordedEvent {
  constructor(
    public readonly auditId: string,
    public readonly eventType: string,
    public readonly entityType: string,
    public readonly entityId: string,
    public readonly timestamp: Date,
  ) {}
}
