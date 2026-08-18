import { Injectable } from '@nestjs/common';
import { Prisma, DeliveryStatus } from '@prisma/client';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';
import { Delivery, DeliveryProps } from '../../../domain/aggregates/delivery.entity';
import { DeliveryPersistenceMapper, DeliveryPersistenceProps } from '../mappers/delivery-persistence.mapper';

@Injectable()
export class DeliveryPersistenceStrategy extends BasePersistenceStrategy<
  Delivery,
  DeliveryProps,
  DeliveryPersistenceProps,
  Prisma.DeliveryEntityCreateInput,
  Prisma.DeliveryEntityUpdateInput
> {
  /**
   * ATOMIC CREATE
   */
  toPrismaCreate(delivery: Delivery): Prisma.DeliveryEntityCreateInput {
    const props = DeliveryPersistenceMapper.toPersistence(delivery);

    return {
      id: props.id,
      orderId: props.orderId,
      driver: props.driverId ? { connect: { id: props.driverId } } : undefined,
      status: props.status as DeliveryStatus,
      deliveryAddressSnapshot: props.deliveryAddressSnapshot,
      deliveryLat: props.deliveryLat,
      deliveryLng: props.deliveryLng,
      estimatedDelivery: props.estimatedDelivery,
      actualDelivery: props.actualDelivery,
      pickedUpAt: props.pickedUpAt,
      inTransitAt: props.inTransitAt,
      attemptCount: props.attemptCount,
      maxAttempts: props.maxAttempts,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
      version: 1,
      attempts: {
        create: props.attempts.map((a: any) => ({
          attemptNumber: a.attemptNumber,
          timestamp: a.timestamp,
          outcome: a.outcome,
          failureReason: a.failureReason,
          notes: a.notes,
        })),
      },
    };
  }

  /**
   * SURGICAL DIFF STRATEGY
   */
  toPrismaUpdateWithDiff(
    delivery: Delivery,
    original: DeliveryPersistenceProps,
    existingAttemptNumbers: number[],
  ): Prisma.DeliveryEntityUpdateInput {
    const current = DeliveryPersistenceMapper.toPersistence(delivery);

    const scalarDiff = this.computeDiff(original, current, {
      immutableFields: ['id', 'orderId', 'createdAt', 'version'],
      excludeFields: ['attempts', 'driverId'],
      includeVersion: true,
    });

    // Map attemptNumber to 'id' for computeArrayDelta compatibility
    const currentAttempts = current.attempts.map((a: any) => ({ ...a, id: a.attemptNumber }));
    const attemptDelta = this.computeArrayDelta(existingAttemptNumbers as any, currentAttempts as any);

    const updateInput: any = {
      ...scalarDiff,
      attempts: {
        ...(attemptDelta.toDelete.length > 0 && {
          deleteMany: { attemptNumber: { in: attemptDelta.toDelete as any } },
        }),
        ...(attemptDelta.toCreate.length > 0 && {
          create: (attemptDelta.toCreate as any[]).map((a) => ({
            attemptNumber: a.attemptNumber,
            timestamp: a.timestamp,
            outcome: a.outcome,
            failureReason: a.failureReason,
            notes: a.notes,
          })),
        }),
        ...(attemptDelta.toUpdate.length > 0 && {
          update: (attemptDelta.toUpdate as any[]).map((a) => ({
            where: { deliveryId_attemptNumber: { deliveryId: current.id, attemptNumber: a.attemptNumber } },
            data: {
              timestamp: a.timestamp,
              outcome: a.outcome,
              failureReason: a.failureReason,
              notes: a.notes,
            },
          })),
        }),
      },
    };

    if (current.driverId !== original.driverId) {
      updateInput.driver = current.driverId 
        ? { connect: { id: current.driverId } } 
        : { disconnect: true };
    }

    if (scalarDiff.status) {
      updateInput.status = scalarDiff.status as DeliveryStatus;
    }

    return updateInput as Prisma.DeliveryEntityUpdateInput;
  }

  /**
   * REPLACE STRATEGY
   */
  toPrismaUpdate(delivery: Delivery): Prisma.DeliveryEntityUpdateInput {
    const props = DeliveryPersistenceMapper.toPersistence(delivery);

    return {
      status: props.status as DeliveryStatus,
      driver: props.driverId ? { connect: { id: props.driverId } } : { disconnect: true },
      deliveryLat: props.deliveryLat,
      deliveryLng: props.deliveryLng,
      estimatedDelivery: props.estimatedDelivery,
      actualDelivery: props.actualDelivery,
      pickedUpAt: props.pickedUpAt,
      inTransitAt: props.inTransitAt,
      attemptCount: props.attemptCount,
      updatedAt: props.updatedAt,
      version: { increment: 1 },
      attempts: {
        deleteMany: {},
        create: props.attempts.map((a: any) => ({
          attemptNumber: a.attemptNumber,
          timestamp: a.timestamp,
          outcome: a.outcome,
          failureReason: a.failureReason,
          notes: a.notes,
        })),
      },
    };
  }
}



