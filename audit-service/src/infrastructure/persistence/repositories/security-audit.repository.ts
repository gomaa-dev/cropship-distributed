import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { BaseRepository } from '@shared/infra/persistence/base.repository';

import { ISecurityAuditRepository } from '../../../domain/contracts/security-audit.repository.interface';
import { ImmutabilityViolationException } from '../../../domain/exceptions/audit.exceptions';
import { SecurityAudit, SecurityAuditProps } from '../../../domain/aggregates/security-audit.aggregate';
import {
  SecurityAuditPersistenceMapper,
  SecurityAuditPersistenceProps,
} from '../mappers/security-audit-persistence.mapper';
import { SecurityAuditPersistenceStrategy } from '../strategies/security-audit-persistence.strategy';

@Injectable()
export class SecurityAuditRepository
  extends BaseRepository<
    SecurityAudit,
    SecurityAuditProps,
    SecurityAuditPersistenceProps,
    SecurityAuditPersistenceStrategy
  >
  implements ISecurityAuditRepository
{
  constructor(prisma: PrismaService, strategy: SecurityAuditPersistenceStrategy) {
    super(prisma, strategy, 'securityAudit');
  }

  override async save(audit: SecurityAudit): Promise<void> {
    const original = this.snapshots.get(audit);
    if (original) {
      throw new ImmutabilityViolationException({ id: audit.id.value });
    }
    return super.save(audit);
  }

  async saveMany(audits: SecurityAudit[]): Promise<void> {
    const data = audits.map((audit) => {
      const original = this.snapshots.get(audit);
      if (original) {
        throw new ImmutabilityViolationException({ id: audit.id.value });
      }
      return SecurityAuditPersistenceMapper.toPersistence(audit);
    });

    await this.prisma.securityAudit.createMany({
      data: data as any[],
    });

    audits.forEach((audit) => this.trackState(audit));
  }

  protected trackState(audit: SecurityAudit): void {
    const props = SecurityAuditPersistenceMapper.toPersistence(audit);
    this.snapshots.set(audit, props);
  }

  async findByUserId(userId: string): Promise<SecurityAudit[]> {
    const raws = await this.prisma.securityAudit.findMany({
      where: { userId },
      orderBy: { timestamp: 'desc' },
    });
    return raws.map((raw) => {
      const domain = SecurityAuditPersistenceMapper.toDomain(raw);
      this.trackState(domain);
      return domain;
    });
  }

  async deleteExpired(before: Date): Promise<number> {
    const result = await this.prisma.securityAudit.deleteMany({
      where: {
        expiresAt: { lt: before },
      },
    });
    return result.count;
  }

  async summarizeAndCleanup(before: Date): Promise<void> {
    // This would typically involve complex aggregation before deletion
    // For now, just a placeholder as it's a T3 task
    await this.deleteExpired(before);
  }
}


