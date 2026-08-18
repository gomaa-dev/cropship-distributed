import { $Enums, Prisma } from '@prisma/client';
import { ChannelDeliveryAttemptEntitySchema } from 'generated/zod';
import { DeliveryAttemptStatus, NotificationChannel } from '@shared/domain/enums';
import { ChannelDeliveryAttempt } from '../../../domain/aggregates/channel-delivery-attempt.entity';
import { DispatchId } from '../../../domain/aggregates/value-objects/dispatch-id.vo';

export class ChannelDeliveryAttemptPersistenceMapper {
  /**
   * INBOUND: THE VALIDATION FIREWALL
   */
  static toDomain(raw: unknown): ChannelDeliveryAttempt {
    const validated = ChannelDeliveryAttemptEntitySchema.parse(raw);

    return ChannelDeliveryAttempt.rehydrate({
      id: validated.id,
      dispatchId: DispatchId.fromString(validated.dispatchId),
      channel: validated.channel as NotificationChannel,
      status: validated.status as DeliveryAttemptStatus,
      attemptCount: validated.attemptCount,
      providerMessageId: validated.providerMessageId ?? null,
      errorCode: validated.errorCode ?? null,
      errorMessage: validated.errorMessage ?? null,
      lastAttemptAt: validated.lastAttemptAt ?? null,
      deliveredAt: validated.deliveredAt ?? null,
    });
  }

  /**
   * OUTBOUND: ENCAPSULATED EXTRACTION
   */
  static toPersistence(
    domain: ChannelDeliveryAttempt,
  ): Prisma.ChannelDeliveryAttemptEntityCreateWithoutDispatchInput {
    return {
      id: domain.id,
      channel: domain.channel as unknown as $Enums.NotificationChannel,
      status: domain.status as unknown as $Enums.DeliveryAttemptStatus,
      attemptCount: domain.attemptCount,
      providerMessageId: domain.providerMessageId,
      errorCode: domain.errorCode,
      errorMessage: domain.errorMessage,
      lastAttemptAt: domain.lastAttemptAt,
      deliveredAt: domain.deliveredAt,
    };
  }

  static toPersistenceUnchecked(
    domain: ChannelDeliveryAttempt,
  ): Prisma.ChannelDeliveryAttemptEntityUncheckedCreateInput {
    return {
      id: domain.id,
      dispatchId: domain.dispatchId.toString(),
      channel: domain.channel as unknown as $Enums.NotificationChannel,
      status: domain.status as unknown as $Enums.DeliveryAttemptStatus,
      attemptCount: domain.attemptCount,
      providerMessageId: domain.providerMessageId,
      errorCode: domain.errorCode,
      errorMessage: domain.errorMessage,
      lastAttemptAt: domain.lastAttemptAt,
      deliveredAt: domain.deliveredAt,
    };
  }
}

