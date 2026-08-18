import { Injectable, Inject } from '@nestjs/common';
import { ISecurityAuditRepository } from '../../domain/contracts/security-audit.repository.interface';
import { SecurityAudit } from '../../domain/aggregates/security-audit.aggregate';

@Injectable()
export class RecordSecurityAuditUseCase {
  constructor(
    @Inject('ISecurityAuditRepository') private readonly repository: ISecurityAuditRepository
  ) {}

  async execute(data: any): Promise<void> {
    const audit = new SecurityAudit(
      data.id, data.eventType, data.userId, data.email, data.success, data.ipAddress, data.userAgent, data.failureReason, data.occurredAt
    );
    await this.repository.save(audit);
  }
}
