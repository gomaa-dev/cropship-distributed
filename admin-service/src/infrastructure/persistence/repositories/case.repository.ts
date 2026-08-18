import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

import { BaseRepository } from '@shared/infra/persistence/base.repository';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { AdminId } from '@admin/domain/value-objects/admin-id.vo';
import { ICaseRepository } from '../../../domain/contracts/case-repository.interface';
import { AdminCase, AdminCaseProps } from '../../../domain/aggregates/admin-case.aggregate';
import { CaseId } from '../../../domain/value-objects/case-id.vo';
import { CasePersistenceMapper, CasePersistenceProps } from '../mappers/case-persistence.mapper';
import { CasePersistenceStrategy } from '../strategies/case-persistence.strategy';

@Injectable()
export class CaseRepository
  extends BaseRepository<AdminCase, AdminCaseProps, CasePersistenceProps, CasePersistenceStrategy>
  implements ICaseRepository
{
  constructor(prisma: PrismaService, strategy: CasePersistenceStrategy) {
    super(prisma, strategy, 'adminCase');
  }

  protected trackState(adminCase: AdminCase): void {
    const snapshot = CasePersistenceMapper.toPersistence(adminCase);
    this.snapshots.set(adminCase, snapshot);
  }

  protected override async getUpdateContext(id: string, tx: PrismaClient) {
    const existing = await (tx as any).adminCase.findUnique({
      where: { id },
      include: {
        comments: { select: { id: true } },
        statusHistory: { select: { id: true } },
      },
    });

    const commentIds = existing?.comments.map((c: any) => c.id) || [];
    const historyIds = existing?.statusHistory.map((h: any) => h.id) || [];

    return [commentIds, historyIds];
  }

  async findById(id: CaseId): Promise<AdminCase | null> {
    const raw = await this.prisma.adminCase.findUnique({
      where: { id: id.toString() },
      include: {
        comments: true,
        statusHistory: true,
      },
    });

    if (!raw) return null;

    const adminCase = CasePersistenceMapper.toDomain(raw);
    this.trackState(adminCase);
    return adminCase;
  }

  async findByAssigneeId(
    adminId: AdminId,
    page: number = 1,
    limit: number = 10,
  ): Promise<{ items: AdminCase[]; total: number }> {
    const skip = (page - 1) * limit;
    const where = { assignedToId: adminId.toString() };

    const [raw, total] = await Promise.all([
      this.prisma.adminCase.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          comments: true,
          statusHistory: true,
        },
      }),
      this.prisma.adminCase.count({ where }),
    ]);

    return {
      items: raw.map((r) => {
        const domain = CasePersistenceMapper.toDomain(r);
        this.trackState(domain);
        return domain;
      }),
      total,
    };
  }

  async findActiveByAssigneeIds(ids: AdminId[]): Promise<AdminCase[]> {
    const raw = await this.prisma.adminCase.findMany({
      where: {
        assignedToId: { in: ids.map((id) => id.toString()) },
        status: { notIn: ['CLOSED', 'CANCELLED'] },
      },
      orderBy: { priority: 'desc' },
      include: {
        comments: true,
        statusHistory: true,
      },
    });

    return raw.map((r) => {
      const domain = CasePersistenceMapper.toDomain(r);
      this.trackState(domain);
      return domain;
    });
  }

  async delete(id: CaseId, version: number): Promise<void> {
    await this.prisma.adminCase.delete({
      where: { id: id.toString(), version },
    });
  }

  async exists(id: CaseId): Promise<boolean> {
    const count = await this.prisma.adminCase.count({
      where: { id: id.toString() },
    });
    return count > 0;
  }
}
