export class SecurityAuditDto {
  id: string;
  eventType: string;
  userId: string;
  timestamp: Date;
  ipAddress: string;
  geolocation?: string;
  sessionId?: string;
  deviceFingerprint?: string;
  correlationId?: string;
  metadata?: any;
  expiresAt: Date;
  storageTier?: 'HOT' | 'WARM' | 'COLD';
}
