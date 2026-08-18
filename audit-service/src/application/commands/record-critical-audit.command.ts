export interface RecordCriticalAuditCommand {
  eventType: string;
  entityType: string;
  entityId: string;
  performedBy?: string;
  reason?: string;
  correlationId?: string;
  sessionId?: string;
  rawPayload?: string;
}
