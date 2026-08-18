export interface RecordSecurityAuditCommand {
  eventType: string;
  userId: string;
  ipAddress: string;
  userAgent: string;
  sessionId?: string;
  deviceFingerprint?: string;
  correlationId?: string;
  metadata?: any;
}
