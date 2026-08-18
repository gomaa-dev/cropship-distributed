import { Injectable, Inject } from '@nestjs/common';
import { ICriticalAuditRepository } from '../../domain/contracts/critical-audit.repository.interface';
import { CriticalAudit } from '../../domain/aggregates/critical-audit.aggregate';

@Injectable()
export class RecordCriticalAuditUseCase {
  constructor(
    @Inject('ICriticalAuditRepository') private readonly repository: ICriticalAuditRepository
  ) {}

  async execute(data: any): Promise<void> {
    const audit = new CriticalAudit(
      data.id, data.action, data.targetType, data.targetId, data.actorId, data.actorEmail,
      data.details, data.previousState, data.newState, data.ipAddress, data.userAgent, data.occurredAt, data.hash
    );
    await this.repository.save(audit);
  }
}
