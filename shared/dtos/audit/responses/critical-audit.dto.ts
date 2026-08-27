export class CriticalAuditDto {
  id: string;
  eventType: string;
  entityType: string;
  entityId: string;
  performedBy?: string;
  timestamp: Date;
  reason?: string;
  correlationId?: string;
  sessionId?: string;
  previousHash: string;
  currentHash: string;
  encryptedPii?: any;
  storageTier?: 'HOT' | 'WARM' | 'COLD';
}
