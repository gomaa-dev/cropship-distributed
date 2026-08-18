// @ts-nocheck
export interface IAuditSummaryRepository {
  incrementCriticalCount(date: string): Promise<void>;
  incrementSecuritySuccessCount(date: string): Promise<void>;
  incrementSecurityFailureCount(date: string): Promise<void>;
  incrementActivityCount(date: string): Promise<void>;
}
