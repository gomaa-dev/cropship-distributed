import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type DriverReleaseCargoNotificationPayload = {
  orderId: string;
  orderNumber: string;
  driverId: string;
  driverPhone: string;
  targetId: string;
};

export class DriverReleaseCargoNotificationEvent extends DomainEvent<DriverReleaseCargoNotificationPayload> {
  readonly eventName = 'DriverReleaseCargoNotification';

  constructor(
    aggregateId: string,
    payload: DriverReleaseCargoNotificationPayload,
    options?: any,
  ) {
    super(aggregateId, payload, options);
    if (!payload.targetId || typeof payload.targetId !== 'string' || payload.targetId.trim() === '') {
      throw new Error('DriverReleaseCargoNotificationEvent: targetId is required in payload');
    }
  }

  public override getRecipientId(): string {
    return this.payload.targetId.trim();
  }
}

