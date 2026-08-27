export class ActivityLogDto {
  id: string;
  action: string;
  userId?: string;
  timestamp: Date;
  correlationId?: string;
  sessionId?: string;
  expiresAt: Date;
  storageTier?: 'HOT' | 'WARM' | 'COLD';
}
