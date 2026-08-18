export interface QueryAuditQuery {
  entityType?: string;
  entityId?: string;
  userId?: string;
  eventType?: string;
  action?: string;
  startDate?: Date;
  endDate?: Date;
  page: number;
  limit: number;
}
