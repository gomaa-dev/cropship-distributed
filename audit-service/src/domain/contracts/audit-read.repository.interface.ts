export interface IAuditReadRepository {
  getRecentCritical(limit?: number): Promise<any[]>;
}
