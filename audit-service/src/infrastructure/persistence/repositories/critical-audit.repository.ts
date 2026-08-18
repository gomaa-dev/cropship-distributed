import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { AuditEntityType } from '../../../domain/enums/prisma-enums';
import { BaseRepository } from '@shared/infra/persistence/base.repository';

import { ICriticalAuditRepository } from '../../../domain/contracts/critical-audit.repository.interface';
import { ImmutabilityViolationException } from '../../../domain/exceptions/audit.exceptions';
import { CriticalAudit, CriticalAuditProps } from '../../../domain/aggregates/critical-audit.aggregate';
import {
  CriticalAuditPersistenceMapper,
  CriticalAuditPersistenceProps,
} from '../mappers/critical-audit-persistence.mapper';
import { CriticalAuditPersistenceStrategy } from '../strategies/critical-audit-persistence.strategy';

@Injectable()
export class CriticalAuditRepository
  extends BaseRepository<
    CriticalAudit,
    CriticalAuditProps,
    CriticalAuditPersistenceProps,
    CriticalAuditPersistenceStrategy
  >
  implements ICriticalAuditRepository
{
  constructor(prisma: PrismaService, strategy: CriticalAuditPersistenceStrategy) {
    super(prisma, strategy, 'criticalAudit');
  }

  override async save(audit: CriticalAudit): Promise<void> {
    const original = this.snapshots.get(audit);
    if (original) {
      throw new ImmutabilityViolationException({ id: audit.id.value });
    }
    return super.save(audit);
  }

  protected trackState(audit: CriticalAudit): void {
    const props = CriticalAuditPersistenceMapper.toPersistence(audit);
    this.snapshots.set(audit, props);
  }

  async findLatestByEntity(entityType: string, entityId: string): Promise<CriticalAudit | null> {
    const raw = await this.prisma.criticalAudit.findFirst({
      where: {
        entityType: entityType as AuditEntityType,
        entityId,
      },
      orderBy: {
        timestamp: 'desc',
      },
    });

    if (!raw) return null;
    const domain = CriticalAuditPersistenceMapper.toDomain(raw);
    this.trackState(domain);
    return domain;
  }

  async findByEntity(entityType: string, entityId: string): Promise<CriticalAudit[]> {
    const raws = await this.prisma.criticalAudit.findMany({
      where: {
        entityType: entityType as AuditEntityType,
        entityId,
      },
      orderBy: {
        timestamp: 'asc',
      },
    });

    return raws.map((raw) => {
      const domain = CriticalAuditPersistenceMapper.toDomain(raw);
      this.trackState(domain);
      return domain;
    });
  }
}


