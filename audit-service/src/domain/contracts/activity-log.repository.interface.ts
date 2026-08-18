export abstract class IActivityLogRepository {
  abstract save(log: any): Promise<void>;
  abstract findByUserId(userId: string): Promise<any[]>;
  abstract deleteExpired(before: Date): Promise<number>;
}
