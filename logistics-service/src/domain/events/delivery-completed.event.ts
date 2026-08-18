import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type DeliveryCompletedPayload = {
  orderId: string;
  driverId: string;
};

export class DeliveryCompletedEvent extends DomainEvent<DeliveryCompletedPayload> {
  readonly eventName = 'DeliveryCompleted';

  public override getRecipientId(): string {
    const recipient = this.payload?.driverId || this.userId;
    if (!recipient || recipient.trim() === '') {
      throw new Error('DeliveryCompletedEvent: recipient user ID is required in payload or actor context');
    }
    return recipient.trim();
  }
}

