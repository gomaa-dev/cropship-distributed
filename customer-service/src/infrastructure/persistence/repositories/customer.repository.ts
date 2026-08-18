import { Injectable } from '@nestjs/common';
import { Prisma, PrismaClient, UserCountry } from '@prisma/client';
import { ListResult } from '@shared/common/utils/pagination/types/pagination.types';
import { PrismaUtil } from '@shared/common/utils/pagination/utils/prisma.util';
import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';
import { SubscriptionPlanId } from '@supplier/domain/value-objects/subscription-plan-id.vo';
import { UserId } from '@user/domain/value-objects/user-id.vo';

import { BaseRepository } from '@shared/infra/persistence/base.repository';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { ConcurrencyException } from '@shared/modules/exception/exceptions/concurrency.exception';
import { TransactionContext } from '@shared/infra/persistence/transaction-context';

import { ICustomerRepository } from '../../../domain/contracts/customer-repository.interface';
import { Customer, CustomerProps } from '../../../domain/aggregates/customer/customer.aggregate';
import { CustomerPersistenceMapper, CustomerPersistenceProps } from '../mappers/customer/customer-persistence.mapper';
import { CustomerPersistenceStrategy } from '../mappers/customer/customer-persistence.strategy';

/**
 * Customer Repository Implementation (Adapter)
 * Implements the ICustomerRepository interface using Prisma ORM
 */
@Injectable()
export class CustomerRepository
  extends BaseRepository<Customer, CustomerProps, CustomerPersistenceProps, CustomerPersistenceStrategy>
  implements ICustomerRepository
{
  constructor(prisma: PrismaService, strategy: CustomerPersistenceStrategy) {
    super(prisma, strategy, 'customerEntity');
  }

  protected trackState(customer: Customer): void {
    const persistenceProps = CustomerPersistenceMapper.toPersistence(customer);
    this.snapshots.set(customer, persistenceProps);
  }

  /**
   * Standard include for all customer queries
   */
  private readonly includeRelations = {
    ActiveSubscriptionEntity: true,
    addresses: true,
  } as const;

  override async save(customer: Customer, context?: TransactionContext): Promise<void> {
    await super.save(customer, context);
  }

  protected override async getUpdateContext(id: string, tx: PrismaClient) {
    const existingCustomer = await tx.customerEntity.findUnique({
      where: { id },
      select: {
        addresses: { select: { id: true } },
        ActiveSubscriptionEntity: { select: { id: true } },
      },
    });

    const existingAddressIds = existingCustomer?.addresses.map((a: { id: string }) => a.id) ?? [];
    const hasExistingSubscription = !!existingCustomer?.ActiveSubscriptionEntity;

    return [existingAddressIds, hasExistingSubscription];
  }

  /**
   * Find customer by ID
   */
  async findById(id: CustomerId): Promise<Customer | null> {
    const raw = await this.prisma.customerEntity.findUnique({
      where: { id: id.toString(), ...PrismaUtil.onlyActive() },
      include: this.includeRelations,
    });

    if (!raw) return null;

    const customer = CustomerPersistenceMapper.toDomain(raw);
    this.trackState(customer);
    return customer;
  }

  async findByUserId(userId: UserId): Promise<Customer | null> {
    const raw = await this.prisma.customerEntity.findUnique({
      where: { userId: userId.value, ...PrismaUtil.onlyActive() },
      include: this.includeRelations,
    });

    if (!raw) return null;

    const customer = CustomerPersistenceMapper.toDomain(raw);
    this.trackState(customer);
    return customer;
  }

  async saveMany(customers: Customer[]): Promise<void> {
    if (customers.length === 0) return;

    const workUnits = customers.map((customer) => ({
      customer,
      events: customer.pullEvents(),
      original: this.getSnapshot(customer), // Get original state for batch
    }));

    const allEvents = workUnits.flatMap((u) => u.events);

    try {
      await this.prisma.$transaction(async (tx) => {
        for (const { customer, original } of workUnits) {
          const isNew = !original;

          if (isNew) {
            await tx.customerEntity.create({
              data: this.strategy.toPrismaCreate(customer),
            });
          } else {
            const context = await this.getUpdateContext(customer.id.value, tx as any);
            const updateInput = this.strategy.toPrismaUpdateWithDiff(
              customer,
              original,
              context[0] as string[], // existingAddressIds
              context[1] as boolean, // hasExistingSubscription
            );

            await tx.customerEntity.update({
              where: {
                id: customer.id.value,
                version: original.version,
              },
              data: updateInput,
            });
          }
        }

        // Persist events
        if (allEvents.length > 0) {
          await this.persistEvents(tx as any, allEvents);
        }
      });

      for (const customer of customers) {
        this.trackState(customer);
      }
    } catch (error) {
      if ((error as any).code === 'P2025') {
        throw new ConcurrencyException('Concurrency conflict in batch save');
      }
      throw error;
    }
  }

  async delete(id: CustomerId, version: number): Promise<void> {
    await this.prisma.customerEntity.update({
      where: {
        id_version: {
          id: id.toString(),
          version: version,
        },
      },
      data: {
        deletedAt: new Date(),
        version: { increment: 1 },
      },
    });
  }

  async exists(id: CustomerId): Promise<boolean> {
    const result = await this.prisma.customerEntity.findFirst({
      where: { id: id.toString(), ...PrismaUtil.onlyActive() },
      select: { id: true },
    });
    return !!result;
  }

  async findByIds(
    ids: Array<CustomerId>,
    page?: number,
    limit?: number,
  ): Promise<ListResult<Customer>> {
    const stringIds = ids.map((id) => id.toString());

    const where: Prisma.CustomerEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
      id: { in: stringIds },
    };

    const [raw, total] = await Promise.all([
      this.prisma.customerEntity.findMany({
        where,
        include: this.includeRelations,
        ...PrismaUtil.paginate(page, limit),
      }),
      this.prisma.customerEntity.count({ where }),
    ]);

    const items = CustomerPersistenceMapper.toDomainMany(raw);
    items.forEach((i) => this.trackState(i));

    return {
      items,
      total,
    };
  }

  async findSubscriptionsEndingSoon(
    daysThreshold: number,
    page?: number,
    limit?: number,
  ): Promise<ListResult<Customer>> {
    const where: Prisma.CustomerEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
      ActiveSubscriptionEntity: {
        status: 'active',
        currentPeriodEnd: PrismaUtil.toDateRange(new Date(), this.getDateThreshold(daysThreshold)),
      },
    };

    const [raw, total] = await Promise.all([
      this.prisma.customerEntity.findMany({
        where,
        include: this.includeRelations,
        orderBy: { ActiveSubscriptionEntity: { currentPeriodEnd: 'asc' } },
        ...PrismaUtil.paginate(page, limit),
      }),
      this.prisma.customerEntity.count({ where }),
    ]);

    const items = CustomerPersistenceMapper.toDomainMany(raw);
    items.forEach((i) => this.trackState(i));

    return { items, total };
  }

  async findPastDueSubscriptions(page?: number, limit?: number): Promise<ListResult<Customer>> {
    const where: Prisma.CustomerEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
      ActiveSubscriptionEntity: { status: 'past_due' },
    };

    const [raw, total] = await Promise.all([
      this.prisma.customerEntity.findMany({
        where,
        include: this.includeRelations,
        orderBy: { ActiveSubscriptionEntity: { currentPeriodEnd: 'asc' } },
        ...PrismaUtil.paginate(page, limit),
      }),
      this.prisma.customerEntity.count({ where }),
    ]);

    const items = CustomerPersistenceMapper.toDomainMany(raw);
    items.forEach((i) => this.trackState(i));

    return { items, total };
  }

  async findTrialsEndingSoon(
    daysThreshold: number,
    page?: number,
    limit?: number,
  ): Promise<ListResult<Customer>> {
    const where: Prisma.CustomerEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
      ActiveSubscriptionEntity: {
        status: 'trialing',
        trialEnd: PrismaUtil.toDateRange(new Date(), this.getDateThreshold(daysThreshold)),
      },
    };

    const [raw, total] = await Promise.all([
      this.prisma.customerEntity.findMany({
        where,
        include: this.includeRelations,
        orderBy: { ActiveSubscriptionEntity: { trialEnd: 'asc' } },
        ...PrismaUtil.paginate(page, limit),
      }),
      this.prisma.customerEntity.count({ where }),
    ]);

    const items = CustomerPersistenceMapper.toDomainMany(raw);
    items.forEach((i) => this.trackState(i));

    return { items, total };
  }

  async findBySubscriptionPlan(
    planId: SubscriptionPlanId,
    page?: number,
    limit?: number,
  ): Promise<ListResult<Customer>> {
    const where: Prisma.CustomerEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
      ActiveSubscriptionEntity: {
        planId: planId.toNumber(),
        status: { in: ['active', 'trialing'] },
      },
    };

    const [raw, total] = await Promise.all([
      this.prisma.customerEntity.findMany({
        where,
        include: this.includeRelations,
        orderBy: { createdAt: 'desc' },
        ...PrismaUtil.paginate(page, limit),
      }),
      this.prisma.customerEntity.count({ where }),
    ]);

    const items = CustomerPersistenceMapper.toDomainMany(raw);
    items.forEach((i) => this.trackState(i));

    return { items, total };
  }

  async findActiveSubscribers(page?: number, limit?: number): Promise<ListResult<Customer>> {
    const where: Prisma.CustomerEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
      ActiveSubscriptionEntity: { status: 'active' },
    };

    const [raw, total] = await Promise.all([
      this.prisma.customerEntity.findMany({
        where,
        include: this.includeRelations,
        orderBy: {
          ActiveSubscriptionEntity: {
            subscribedAt: 'desc',
          },
        },
        ...PrismaUtil.paginate(page, limit),
      }),
      this.prisma.customerEntity.count({ where }),
    ]);

    const items = CustomerPersistenceMapper.toDomainMany(raw);
    items.forEach((i) => this.trackState(i));

    return { items, total };
  }

  async findByLoyaltyPointsRange(
    min: number,
    max: number,
    page?: number,
    limit?: number,
  ): Promise<ListResult<Customer>> {
    const where: Prisma.CustomerEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
      loyaltyPoints: {
        gte: min,
        lte: max,
      },
    };

    const [raw, total] = await Promise.all([
      this.prisma.customerEntity.findMany({
        where,
        include: this.includeRelations,
        orderBy: {
          loyaltyPoints: 'desc',
        },
        ...PrismaUtil.paginate(page, limit),
      }),
      this.prisma.customerEntity.count({ where }),
    ]);

    const items = CustomerPersistenceMapper.toDomainMany(raw);
    items.forEach((i) => this.trackState(i));

    return { items, total };
  }

  async findByCountry(
    country: UserCountry,
    page?: number,
    limit?: number,
  ): Promise<ListResult<Customer>> {
    const where: Prisma.CustomerEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
      addresses: {
        some: {
          country,
          isDefault: true,
        },
      },
    };

    const [raw, total] = await Promise.all([
      this.prisma.customerEntity.findMany({
        where,
        include: this.includeRelations,
        ...PrismaUtil.paginate(page, limit),
      }),
      this.prisma.customerEntity.count({ where }),
    ]);

    const items = CustomerPersistenceMapper.toDomainMany(raw);
    items.forEach((i) => this.trackState(i));

    return { items, total };
  }

  async count(): Promise<number> {
    return this.prisma.customerEntity.count();
  }

  async countActiveSubscribers(): Promise<number> {
    return this.prisma.customerEntity.count({
      where: {
        ...PrismaUtil.onlyActive(),
        ActiveSubscriptionEntity: {
          status: 'active',
        },
      },
    });
  }

  private getDateThreshold(days: number): Date {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date;
  }
}


