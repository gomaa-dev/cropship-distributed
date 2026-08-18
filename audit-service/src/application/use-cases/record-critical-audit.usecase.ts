import { Injectable, Logger } from '@nestjs/common';
import { ICriticalAuditRepository } from '../../domain/contracts/critical-audit.repository.interface';
import { CriticalAudit } from '../../domain/aggregates/critical-audit.aggregate';
import { RecordCriticalAuditCommand } from '../commands/record-critical-audit.command';

@Injectable()
export class RecordCriticalAuditUseCase {
  private readonly logger = new Logger(RecordCriticalAuditUseCase.name);

  constructor(private readonly repository: ICriticalAuditRepository) {}

  async execute(command: RecordCriticalAuditCommand): Promise<void> {
    this.logger.debug({ entityType: command.entityType, entityId: command.entityId }, `Recording critical audit for ${command.entityType}:${command.entityId}`);

    // 1. Fetch latest record to get previous hash
    const latest = await this.repository.findLatestByEntity(command.entityType, command.entityId);
    const previousHash = latest ? latest.hashChain.currentHash : '0'.repeat(64);

    // 2. Create aggregate (computes new hash)
    const audit = CriticalAudit.create({
      ...command,
      previousHash,
    });

    // 3. Persist
    await this.repository.save(audit);
  }
}

