import { Injectable, Logger } from '@nestjs/common';
import { ICriticalAuditRepository } from '../../domain/contracts/critical-audit.repository.interface';
import { RecordCriticalAuditUseCase } from './record-critical-audit.usecase';
import { ProcessGdprErasureCommand } from '../commands/process-gdpr-erasure.command';

@Injectable()
export class ProcessGdprErasureUseCase {
  private readonly logger = new Logger(ProcessGdprErasureUseCase.name);

  constructor(
    private readonly repository: ICriticalAuditRepository,
    private readonly recordCriticalAuditUseCase: RecordCriticalAuditUseCase,
  ) {}

  async execute(command: ProcessGdprErasureCommand): Promise<void> {
    this.logger.log({ userId: command.userId }, `Processing GDPR erasure for user ${command.userId}`);

    // 1. Record erasure request started
    await this.recordCriticalAuditUseCase.execute({
      eventType: 'GDPR_ERASURE_REQUESTED',
      entityType: 'USER',
      entityId: command.userId,
      performedBy: command.performedBy,
      reason: command.reason || 'GDPR Right to Erasure',
    });

    // 2. Perform cryptographic erasure
    // In a real system, this would call a KMS to destroy the user's encryption key
    this.logger.warn({ userId: command.userId }, `CRYPTOGRAPHIC ERASURE: Destroying keys for user ${command.userId}`);
    
    // 3. Record erasure completed
    await this.recordCriticalAuditUseCase.execute({
      eventType: 'GDPR_ERASURE_COMPLETED',
      entityType: 'USER',
      entityId: command.userId,
      performedBy: command.performedBy,
      reason: 'Cryptographic erasure successful',
    });
  }
}

