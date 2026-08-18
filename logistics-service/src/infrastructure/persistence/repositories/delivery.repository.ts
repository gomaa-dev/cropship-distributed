import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { BaseRepository } from '@shared/infra/persistence/base.repository';
import { IDeliveryRepository } from '../../../domain/contracts/delivery.repository.interface';
import { Delivery, DeliveryProps } from '../../../domain/aggregates/delivery.entity';
import { DeliveryId } from '@logistics/domain/value-objects/delivery-id.vo';
import { DeliveryPersistenceMapper, DeliveryPersistenceProps } from '../mappers/delivery-persistence.mapper';
import { DeliveryPersistenceStrategy } from '../mappers/delivery-persistence.strategy';

@Injectable()
export class DeliveryRepository
  extends BaseRepository<Delivery, DeliveryProps, DeliveryPersistenceProps, DeliveryPersistenceStrategy>
  implements IDeliveryRepository
{
  private readonly includeRelations = {
    attempts: {
      orderBy: { attemptNumber: 'asc' },
    },
  } as const;

  constructor(prisma: PrismaService, strategy: DeliveryPersistenceStrategy) {
    super(prisma, strategy, 'deliveryEntity');
  }

  protected trackState(delivery: Delivery): void {
    const persistenceProps = DeliveryPersistenceMapper.toPersistence(delivery);
    this.snapshots.set(delivery, persistenceProps);
  }

  override async save(delivery: Delivery): Promise<void> {
    await super.save(delivery);
  }

  protected override async getUpdateContext(id: string, tx: PrismaClient) {
    const existing = await tx.deliveryEntity.findUnique({
      where: { id },
      select: { attempts: { select: { attemptNumber: true } } },
    });
    const attemptNumbers = existing?.attempts.map(a => a.attemptNumber) ?? [];
    return [attemptNumbers];
  }

  async findById(id: DeliveryId): Promise<Delivery | null> {
    const raw = await this.prisma.deliveryEntity.findUnique({
      where: { id: id.toString() },
      include: this.includeRelations,
    });

    if (!raw) return null;

    const delivery = DeliveryPersistenceMapper.toDomain(raw);
    this.trackState(delivery);
    return delivery;
  }

  async findByOrderId(orderId: string): Promise<Delivery | null> {
    const raw = await this.prisma.deliveryEntity.findUnique({
      where: { orderId },
      include: this.includeRelations,
    });

    if (!raw) return null;

    const delivery = DeliveryPersistenceMapper.toDomain(raw);
    this.trackState(delivery);
    return delivery;
  }

  async findActiveByDriverId(driverId: string): Promise<Delivery | null> {
    const raw = await this.prisma.deliveryEntity.findFirst({
      where: {
        driverId,
        status: { in: ['PICKED_UP', 'IN_TRANSIT'] },
      },
      include: this.includeRelations,
    });

    if (!raw) return null;

    const delivery = DeliveryPersistenceMapper.toDomain(raw);
    this.trackState(delivery);
    return delivery;
  }

  async findByDriverId(driverId: string): Promise<Delivery[]> {
    const raws = await this.prisma.deliveryEntity.findMany({
      where: { driverId, status: { not: 'DELIVERED' } },
      include: this.includeRelations,
    });

    const deliveries = raws.map((raw) => DeliveryPersistenceMapper.toDomain(raw));
    deliveries.forEach((d) => this.trackState(d));
    return deliveries;
  }
}


