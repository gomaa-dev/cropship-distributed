export interface AuditLogSummary {
  id: string;
  adminId: string;
  adminName: string;
  action: string;
  targetType: string;
  targetId: string;
  status: 'SUCCESS' | 'FAILURE';
  occurredAt: Date;
}

export interface AuditLogDetails extends AuditLogSummary {
  metadata: {
    previousState: any;
    newState: any;
    errorMessage: string | null;
  };
  requestContext: {
    ipAddress: string | null;
    userAgent: string | null;
    sessionId: string | null;
  };
}

export interface AuditLogListResponse {
  items: AuditLogSummary[];
  total: number;
  page: number;
  limit: number;
}

export abstract class IAdminAuditLogReadRepository {
  abstract getLogs(options: {
    page: number;
    limit: number;
    adminId?: string;
    action?: string;
  }): Promise<AuditLogListResponse>;

  abstract getLogDetails(logId: string): Promise<AuditLogDetails | null>;
}


