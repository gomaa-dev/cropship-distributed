import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';

import { ListResult } from '@shared/common/utils/pagination/types/pagination.types';
import { PrismaUtil } from '@shared/common/utils/pagination/utils/prisma.util';
import { SubscriptionPlanId } from '@supplier/domain/value-objects/subscription-plan-id.vo';
import { BaseRepository } from '@shared/infra/persistence/base.repository';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { ISubscriptionPlanRepository } from '../../../domain/contracts/subscription-plan-repository.interface';
import {
  SubscriptionPlan,
  SubscriptionPlanProps,
} from '../../../domain/aggregates/subscription-plan/subscription-plan.aggregate';
import {
  SubscriptionPlanPersistenceMapper,
  SubscriptionPlanPersistenceProps,
} from '../mappers/subscription-plan/subscription-plan-persistence.mapper';
import { SubscriptionPlanPersistenceStrategy } from '../mappers/subscription-plan/subscription-plan-persistence.strategy';

@Injectable()
export class SubscriptionPlanRepository
  extends BaseRepository<
    SubscriptionPlan,
    SubscriptionPlanProps,
    SubscriptionPlanPersistenceProps,
    SubscriptionPlanPersistenceStrategy
  >
  implements ISubscriptionPlanRepository
{
  constructor(prisma: PrismaService, strategy: SubscriptionPlanPersistenceStrategy) {
    super(prisma, strategy, 'subscriptionPlanEntity');
  }

  protected trackState(plan: SubscriptionPlan): void {
    const persistenceProps = SubscriptionPlanPersistenceMapper.toPersistence(plan);
    this.snapshots.set(plan, persistenceProps);
  }

  /**
   * Find plan by ID
   */

  protected readonly includeRelations = {} as const;

  override async save(entity: SubscriptionPlan): Promise<void> {
    await super.save(entity);
  }

  async saveMany(entities: SubscriptionPlan[]): Promise<void> {
    const ids = entities.map((e) => e.id.toNumber());

    const existingRecords = await this.prisma.subscriptionPlanEntity.findMany({
      where: { id: { in: ids } },
      select: { id: true, version: true },
    });

    const existingMap = new Map(existingRecords.map((r) => [r.id, r]));
    const allEvents = entities.flatMap((e) => e.pullEvents());

    await this.prisma.$transaction(async (tx) => {
      for (const entity of entities) {
        const id = entity.id.toNumber();
        const existing = existingMap.get(id);

        if (!existing) {
          await tx.subscriptionPlanEntity.create({
            data: this.strategy.toPrismaCreate(entity),
          });
        } else {
          const data = SubscriptionPlanPersistenceMapper.toPersistence(entity) as any;
          delete data.id; // Protect ID during update

          await tx.subscriptionPlanEntity.update({
            where: {
              id_version: { id, version: existing.version },
            },
            data: {
              ...data,
              version: { increment: 1 },
            },
          });
        }
      }

      if (allEvents.length > 0) {
        await this.persistEvents(tx as any, allEvents);
      }
    });
  }

  async delete(id: SubscriptionPlanId): Promise<void> {
    await this.prisma.subscriptionPlanEntity.delete({
      where: {
        id: id.toNumber(),
      },
    });
  }

  async findById(id: SubscriptionPlanId): Promise<SubscriptionPlan | null> {
    const raw = await this.prisma.subscriptionPlanEntity.findUnique({
      where: { id: id.toNumber(), ...PrismaUtil.onlyActive() },
      include: this.includeRelations,
    });

    if (!raw) return null;

    const domain = SubscriptionPlanPersistenceMapper.toDomain(raw);
    this.trackState(domain);
    return domain;
  }

  async findByIds(
    ids: Array<SubscriptionPlanId>,
    page?: number,
    limit?: number,
  ): Promise<ListResult<SubscriptionPlan>> {
    const stringIds = ids.map((id) => id.toNumber());

    const where: Prisma.SubscriptionPlanEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
      id: { in: stringIds },
    };

    const [raw, total] = await Promise.all([
      this.prisma.subscriptionPlanEntity.findMany({
        where,
        include: this.includeRelations,
        ...PrismaUtil.paginate(page, limit),
      }),
      this.prisma.subscriptionPlanEntity.count({ where }),
    ]);

    const items = raw.map((raw) => {
      const domain = SubscriptionPlanPersistenceMapper.toDomain(raw);
      this.trackState(domain);
      return domain;
    });

    return {
      items,
      total,
    };
  }

  async exists(id: SubscriptionPlanId): Promise<boolean> {
    const result = await this.prisma.subscriptionPlanEntity.findFirst({
      where: { id: id.toNumber(), ...PrismaUtil.onlyActive() },
      select: { id: true },
    });

    return !!result;
  }

  async count(): Promise<number> {
    return this.prisma.subscriptionPlanEntity.count();
  }

  protected override getWhereClause(id: string, version: number): any {
    return {
      id: Number(id),
      version,
    };
  }
}

