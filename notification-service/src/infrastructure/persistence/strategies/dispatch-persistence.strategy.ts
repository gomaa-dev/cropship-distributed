import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';

import { ChannelDeliveryAttempt } from '../../../domain/aggregates/channel-delivery-attempt.entity';
import {
  NotificationDispatch,
  NotificationDispatchProps,
} from '../../../domain/aggregates/notification-dispatch.aggregate';
import { ChannelDeliveryAttemptPersistenceMapper } from '../mappers/channel-delivery-attempt-persistence.mapper';
import {
  NotificationDispatchPersistenceMapper,
  NotificationDispatchPersistenceProps,
} from '../mappers/dispatch-persistence.mapper';

@Injectable()
export class NotificationDispatchPersistenceStrategy extends BasePersistenceStrategy<
  NotificationDispatch,
  NotificationDispatchProps,
  NotificationDispatchPersistenceProps,
  Prisma.NotificationDispatchEntityCreateInput,
  Prisma.NotificationDispatchEntityUpdateInput
> {
  toPrismaCreate(domain: NotificationDispatch): Prisma.NotificationDispatchEntityCreateInput {
    const props = NotificationDispatchPersistenceMapper.toPersistence(domain);

    return {
      id: props.id,
      user: { connect: { id: props.userId } },
      template: props.templateId ? { connect: { id: props.templateId } } : undefined,
      eventId: props.eventId,
      aggregateId: props.aggregateId,
      idempotencyKey: props.idempotencyKey,
      correlationId: props.correlationId,
      eventPayload: props.eventPayload,
      hydratedTitle: props.hydratedTitle,
      hydratedBody: props.hydratedBody,
      status: props.status,
      priority: props.priority,
      scheduledFor: props.scheduledFor,
      createdAt: props.createdAt,
      completedAt: props.completedAt,
      version: 1,
      deliveryAttempts: {
        create: props.deliveryAttempts,
      },
    };
  }

  toPrismaUpdateWithDiff(
    domain: NotificationDispatch,
    original: NotificationDispatchPersistenceProps,
    existingAttemptIds: string[],
  ): Prisma.NotificationDispatchEntityUpdateInput {
    const current = NotificationDispatchPersistenceMapper.toPersistence(domain);

    const scalarDiff = this.computeDiff(original, current, {
      immutableFields: [
        'id',
        'userId',
        'eventId',
        'aggregateId',
        'idempotencyKey',
        'correlationId',
        'createdAt',
        'version',
      ],
      excludeFields: ['deliveryAttempts'],
    });

    const attemptsDelta = this.computeArrayDelta(
      existingAttemptIds,
      current.deliveryAttempts as any,
    );

    return {
      ...scalarDiff,
      deliveryAttempts: {
        ...(attemptsDelta.toDelete.length > 0 && {
          deleteMany: { id: { in: attemptsDelta.toDelete } },
        }),
        ...(attemptsDelta.toCreate.length > 0 && {
          create: attemptsDelta.toCreate as any,
        }),
        ...(attemptsDelta.toUpdate.length > 0 && {
          update: (attemptsDelta.toUpdate as any[]).map((a) => ({
            where: { id: a.id },
            data: {
              ...a,
              id: undefined, // Protect PK
            },
          })),
        }),
      },
    };
  }
}

@Injectable()
export class ChannelDeliveryAttemptPersistenceStrategy {
  static toPrismaCreate(
    domain: ChannelDeliveryAttempt,
  ): Prisma.ChannelDeliveryAttemptEntityUncheckedCreateInput {
    return ChannelDeliveryAttemptPersistenceMapper.toPersistenceUnchecked(domain);
  }

  static toPrismaUpsert(
    domain: ChannelDeliveryAttempt,
  ): Prisma.ChannelDeliveryAttemptEntityUpsertArgs {
    const data = ChannelDeliveryAttemptPersistenceMapper.toPersistenceUnchecked(domain);
    return {
      where: {
        dispatchId_channel: {
          dispatchId: data.dispatchId,
          channel: data.channel,
        },
      },
      update: {
        status: data.status,
        attemptCount: data.attemptCount,
        providerMessageId: data.providerMessageId,
        errorCode: data.errorCode,
        errorMessage: data.errorMessage,
        lastAttemptAt: data.lastAttemptAt,
        deliveredAt: data.deliveredAt,
      },
      create: data,
    };
  }
}



