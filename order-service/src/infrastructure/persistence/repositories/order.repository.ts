import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

import { OrderId } from '@shared/domain/value-object/order-id.vo';
import { BaseRepository } from '@shared/infra/persistence/base.repository';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { IOrderRepository } from '../../../domain/contracts/order.repository.interface';
import { Order, OrderPersistenceProps, OrderProps } from '../../../domain/aggregates/order.aggregate';
import { OrderPersistenceMapper, OrderWithRelations } from '../../mappers/order-persistence.mapper';
import { OrderPersistenceStrategy } from '../../persistence/strategies/order-persistence.strategy';

@Injectable()
export class OrderRepository
  extends BaseRepository<Order, OrderProps, OrderPersistenceProps, OrderPersistenceStrategy>
  implements IOrderRepository
{
  private readonly includeRelations = {
    items: true,
    statusHistory: {
      orderBy: { createdAt: 'asc' },
    },
    refunds: true,
    customer: {
      include: {
        user: true,
      },
    },
  } as const;

  constructor(prisma: PrismaService, strategy: OrderPersistenceStrategy) {
    super(prisma, strategy, 'orderEntity');
  }

  protected trackState(order: Order): void {
    const persistenceProps = OrderPersistenceMapper.toPersistence(order);
    this.snapshots.set(order, persistenceProps);
  }

  override async save(order: Order): Promise<void> {
    await super.save(order);
  }

  protected override async getUpdateContext(id: string, tx: PrismaClient) {
    const existing = await tx.orderEntity.findUnique({
      where: { id },
      select: { statusHistory: { select: { id: true } } },
    });
    const existingHistoryIds = existing?.statusHistory.map((h) => h.id) ?? [];
    return [existingHistoryIds];
  }

  async findById(id: OrderId): Promise<Order | null> {
    const raw = await this.prisma.orderEntity.findUnique({
      where: { id: id.toString() },
      include: this.includeRelations,
    });

    if (!raw) return null;

    const order = OrderPersistenceMapper.toDomain(raw as OrderWithRelations);
    this.trackState(order);
    return order;
  }

  async findByIdempotencyKey(key: string): Promise<Order | null> {
    const raw = await this.prisma.orderEntity.findFirst({
      where: { idempotencyKey: key },
      include: this.includeRelations,
    });

    if (!raw) return null;

    const order = OrderPersistenceMapper.toDomain(raw as OrderWithRelations);
    this.trackState(order);
    return order;
  }

  async findByIdWithRelations(id: OrderId): Promise<OrderWithRelations | null> {
    const raw = await this.prisma.orderEntity.findUnique({
      where: { id: id.toString() },
      include: this.includeRelations,
    });

    return raw as OrderWithRelations | null;
  }

  async findByIdempotencyKeyWithRelations(key: string): Promise<OrderWithRelations | null> {
    const raw = await this.prisma.orderEntity.findFirst({
      where: { idempotencyKey: key },
      include: this.includeRelations,
    });

    return raw as OrderWithRelations | null;
  }

  async getNextOrderNumberForYear(year: number): Promise<string> {
    const result = await this.prisma.$queryRaw<[{ get_next_order_number: number }]>`
      SELECT get_next_order_number(${year}::int)
    `;
    
    const sequence = result[0].get_next_order_number;
    const zeroPadded = String(sequence).padStart(4, '0');
    return `CS-${year}-${zeroPadded}`;
  }

  // [PAYMOB_DISABLED]
  /*
  async findByPaymentLinkId(paymentLinkId: string): Promise<Order | null> {
    const raw = await this.prisma.orderEntity.findFirst({
      where: { paymentLinkId },
      include: this.includeRelations,
    });

    if (!raw) return null;

    const order = OrderPersistenceMapper.toDomain(raw as OrderWithRelations);
    this.trackState(order);
    return order;
  }

  async findByPaymentLinkIdWithRelations(paymentLinkId: string): Promise<OrderWithRelations | null> {
    const raw = await this.prisma.orderEntity.findFirst({
      where: { paymentLinkId },
      include: this.includeRelations,
    });

    return raw as OrderWithRelations | null;
  }
  */
}
