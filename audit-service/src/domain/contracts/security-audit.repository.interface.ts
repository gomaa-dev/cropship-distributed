export abstract class ISecurityAuditRepository {
  abstract save(audit: any): Promise<void>;
  abstract saveMany(audits: any[]): Promise<void>;
  abstract findByUserId(userId: string): Promise<any[]>;
  abstract deleteExpired(before: Date): Promise<number>;
  abstract summarizeAndCleanup(before: Date): Promise<void>;
}
