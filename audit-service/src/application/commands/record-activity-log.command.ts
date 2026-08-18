export interface RecordActivityLogCommand {
  action: string;
  userId?: string;
  correlationId?: string;
  sessionId?: string;
}
