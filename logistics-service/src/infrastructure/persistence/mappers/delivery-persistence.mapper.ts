import { DeliveryEntitySchema } from 'generated/zod';
import { DeliveryId } from '@logistics/domain/value-objects/delivery-id.vo';

import { DeliveryStatus } from '../../../domain/enums/prisma-enums';

import { Delivery } from '../../../domain/aggregates/delivery.entity';
import { DeliveryAttempt } from '../../../domain/value-objects/delivery-attempt.vo';

export interface DeliveryPersistenceProps {
  id: string;
  orderId: string;
  driverId: string | null;
  status: DeliveryStatus;
  deliveryAddressSnapshot: any;
  deliveryLat: number | null;
  deliveryLng: number | null;
  estimatedDelivery: Date | null;
  actualDelivery: Date | null;
  pickedUpAt: Date | null;
  inTransitAt: Date | null;
  attemptCount: number;
  maxAttempts: number;
  attempts: any[];
  createdAt: Date;
  updatedAt: Date;
  version: number;
}

export class DeliveryPersistenceMapper {
  /**
   * PERSISTENCE -> DOMAIN
   */
  static toDomain(raw: any): Delivery {
    const validated = DeliveryEntitySchema.parse(raw);

    return Delivery.rehydrate({
      id: DeliveryId.fromString(validated.id),
      orderId: validated.orderId,
      driverId: validated.driverId ?? null,
      status: validated.status as DeliveryStatus,
      deliveryAddressSnapshot: validated.deliveryAddressSnapshot,
      deliveryLat: validated.deliveryLat ?? null,
      deliveryLng: validated.deliveryLng ?? null,
      estimatedDelivery: validated.estimatedDelivery ?? null,
      actualDelivery: validated.actualDelivery ?? null,
      pickedUpAt: validated.pickedUpAt ?? null,
      inTransitAt: validated.inTransitAt ?? null,
      attemptCount: validated.attemptCount,
      maxAttempts: validated.maxAttempts,
      attempts: (raw.attempts || []).map((a: any) =>
        DeliveryAttempt.create({
          attemptNumber: a.attemptNumber,
          timestamp: a.timestamp,
          outcome: a.outcome,
          failureReason: a.failureReason,
          notes: a.notes,
        }),
      ),
      createdAt: validated.createdAt,
      updatedAt: validated.updatedAt,
      version: validated.version,
    });
  }

  /**
   * DOMAIN -> PERSISTENCE
   */
  static toPersistence(delivery: Delivery): DeliveryPersistenceProps {
    return {
      id: delivery.id.toString(),
      orderId: delivery.orderId,
      driverId: delivery.driverId,
      status: delivery.status,
      deliveryAddressSnapshot: delivery.deliveryAddressSnapshot,
      deliveryLat: delivery.deliveryLat,
      deliveryLng: delivery.deliveryLng,
      estimatedDelivery: delivery.estimatedDelivery,
      actualDelivery: delivery.actualDelivery,
      pickedUpAt: delivery.pickedUpAt,
      inTransitAt: delivery.inTransitAt,
      attemptCount: delivery.attemptCount,
      maxAttempts: delivery.maxAttempts,
      attempts: delivery.attempts.map((a) => a.toPersistence()),
      createdAt: delivery.createdAt,
      updatedAt: delivery.updatedAt,
      version: delivery.version,
    };
  }
}


