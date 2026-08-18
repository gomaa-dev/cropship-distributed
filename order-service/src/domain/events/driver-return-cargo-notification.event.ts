import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type DriverReturnCargoNotificationPayload = {
  orderId: string;
  orderNumber: string;
  driverId: string;
  driverPhone: string;
  targetId: string;
};

export class DriverReturnCargoNotificationEvent extends DomainEvent<DriverReturnCargoNotificationPayload> {
  readonly eventName = 'DriverReturnCargoNotification';

  constructor(
    aggregateId: string,
    payload: DriverReturnCargoNotificationPayload,
    options?: any,
  ) {
    super(aggregateId, payload, options);
    if (!payload.targetId || typeof payload.targetId !== 'string' || payload.targetId.trim() === '') {
      throw new Error('DriverReturnCargoNotificationEvent: targetId is required in payload');
    }
  }

  public override getRecipientId(): string {
    return this.payload.targetId.trim();
  }
}

