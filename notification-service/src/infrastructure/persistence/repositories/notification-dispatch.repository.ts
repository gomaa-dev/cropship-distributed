import { Injectable } from '@nestjs/common';

import { NotificationChannel } from '@shared/domain/enums';
import { BaseRepository } from '@shared/infra/persistence/base.repository';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { INotificationDispatchRepository } from '../../../domain/contracts/notification-dispatch.repository.interface';
import { ChannelDeliveryAttempt } from '../../../domain/aggregates/channel-delivery-attempt.entity';
import {
  NotificationDispatch,
  NotificationDispatchProps,
} from '../../../domain/aggregates/notification-dispatch.aggregate';
import { DispatchId } from '../../../domain/aggregates/value-objects/dispatch-id.vo';
import { ChannelDeliveryAttemptPersistenceMapper } from '../mappers/channel-delivery-attempt-persistence.mapper';
import {
  NotificationDispatchPersistenceMapper,
  NotificationDispatchPersistenceProps,
} from '../mappers/dispatch-persistence.mapper';
import {
  ChannelDeliveryAttemptPersistenceStrategy,
  NotificationDispatchPersistenceStrategy,
} from '../strategies/dispatch-persistence.strategy';

@Injectable()
export class NotificationDispatchRepository
  extends BaseRepository<
    NotificationDispatch,
    NotificationDispatchProps,
    NotificationDispatchPersistenceProps,
    NotificationDispatchPersistenceStrategy
  >
  implements INotificationDispatchRepository
{
  constructor(prisma: PrismaService, strategy: NotificationDispatchPersistenceStrategy) {
    super(prisma, strategy, 'notificationDispatchEntity');
  }

  protected trackState(dispatch: NotificationDispatch): void {
    const persistenceProps = NotificationDispatchPersistenceMapper.toPersistence(dispatch);
    this.snapshots.set(dispatch, persistenceProps);
  }

  override async save(dispatch: NotificationDispatch): Promise<void> {
    await super.save(dispatch);
  }

  protected override async getUpdateContext(id: string, tx: any) {
    const attempts = await tx.channelDeliveryAttemptEntity.findMany({
      where: { dispatchId: id },
      select: { id: true },
    });
    return [attempts.map((a: any) => a.id)]; // existingAttemptIds
  }

  async findById(id: DispatchId): Promise<NotificationDispatch | null> {
    const raw = await this.prisma.notificationDispatchEntity.findUnique({
      where: { id: id.toString() },
      include: {
        deliveryAttempts: true,
      },
    });

    if (!raw) return null;

    const dispatch = NotificationDispatchPersistenceMapper.toDomain(raw);
    this.trackState(dispatch);
    return dispatch;
  }

  async findByEventId(eventId: string): Promise<NotificationDispatch | null> {
    const raw = await this.prisma.notificationDispatchEntity.findFirst({
      where: { eventId },
    });

    if (!raw) return null;

    const dispatch = NotificationDispatchPersistenceMapper.toDomain(raw);
    this.trackState(dispatch);
    return dispatch;
  }

  async findByIdempotencyKey(idempotencyKey: string): Promise<NotificationDispatch | null> {
    const raw = await this.prisma.notificationDispatchEntity.findUnique({
      where: { idempotencyKey },
      include: {
        deliveryAttempts: true,
      },
    });

    if (!raw) return null;

    const dispatch = NotificationDispatchPersistenceMapper.toDomain(raw);
    this.trackState(dispatch);
    return dispatch;
  }

  async saveDeliveryAttempt(attempt: ChannelDeliveryAttempt): Promise<void> {
    const upsertData = ChannelDeliveryAttemptPersistenceStrategy.toPrismaUpsert(attempt);
    await this.prisma.channelDeliveryAttemptEntity.upsert(upsertData);
  }

  async findAttemptsByDispatchId(dispatchId: DispatchId): Promise<ChannelDeliveryAttempt[]> {
    const rawList = await this.prisma.channelDeliveryAttemptEntity.findMany({
      where: { dispatchId: dispatchId.toString() },
    });

    return rawList
      .map((raw) => ChannelDeliveryAttemptPersistenceMapper.toDomain(raw))
      .filter((attempt): attempt is ChannelDeliveryAttempt => attempt !== null);
  }

  async findAttemptByChannel(
    dispatchId: DispatchId,
    channel: NotificationChannel,
  ): Promise<ChannelDeliveryAttempt | null> {
    const raw = await this.prisma.channelDeliveryAttemptEntity.findUnique({
      where: {
        dispatchId_channel: {
          dispatchId: dispatchId.toString(),
          channel,
        },
      },
    });
    return raw ? ChannelDeliveryAttemptPersistenceMapper.toDomain(raw) : null;
  }

  async findAttemptByProviderMessageId(
    providerMessageId: string,
  ): Promise<ChannelDeliveryAttempt | null> {
    const raw = await this.prisma.channelDeliveryAttemptEntity.findFirst({
      where: { providerMessageId },
    });
    return raw ? ChannelDeliveryAttemptPersistenceMapper.toDomain(raw) : null;
  }

  async findStaleAttempts(
    channel: NotificationChannel,
    status: string,
    olderThan: Date,
  ): Promise<ChannelDeliveryAttempt[]> {
    const rawList = await this.prisma.channelDeliveryAttemptEntity.findMany({
      where: {
        channel,
        status: status as any,
        lastAttemptAt: {
          lt: olderThan,
        },
      },
    });

    return rawList
      .map((raw) => ChannelDeliveryAttemptPersistenceMapper.toDomain(raw))
      .filter((attempt): attempt is ChannelDeliveryAttempt => attempt !== null);
  }

  async saveAttemptAndUpdateStatus(attempt: ChannelDeliveryAttempt): Promise<void> {
    await this.prisma.$transaction(async (tx) => {
      // 1. Save Attempt
      const upsertData = ChannelDeliveryAttemptPersistenceStrategy.toPrismaUpsert(attempt);
      await tx.channelDeliveryAttemptEntity.upsert(upsertData);

      // 2. Update Dispatch Status
      await this.updateDispatchStatusInternal(attempt.dispatchId, tx);
    });
  }

  async updateDispatchStatus(dispatchId: DispatchId): Promise<void> {
    await this.updateDispatchStatusInternal(dispatchId, this.prisma);
  }

  private async updateDispatchStatusInternal(dispatchId: DispatchId, db: any): Promise<void> {
    // We need to load attempts and dispatch to decide new status
    const attempts = await db.channelDeliveryAttemptEntity.findMany({
      where: { dispatchId: dispatchId.toString() },
    });

    if (attempts.length === 0) return;

    const allFinished = attempts.every((a: any) =>
      ['DELIVERED', 'READ', 'FAILED', 'SKIPPED'].includes(a.status),
    );

    if (allFinished) {
      const allFailed = attempts.every((a: any) => a.status === 'FAILED');
      const newStatus = allFailed ? 'FAILED' : 'COMPLETED';

      await db.notificationDispatchEntity.update({
        where: { id: dispatchId.toString() },
        data: {
          status: newStatus,
          completedAt: new Date(),
        },
      });
    }
  }
}

