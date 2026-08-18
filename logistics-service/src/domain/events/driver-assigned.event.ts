import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type DriverAssignedPayload = {
  deliveryId: string;
  orderId: string;
};

export class DriverAssignedEvent extends DomainEvent<DriverAssignedPayload> {
  readonly eventName = 'DriverAssigned';

  public override getRecipientId(): string {
    const recipient = this.payload?.deliveryId || this.userId;
    if (!recipient || recipient.trim() === '') {
      throw new Error('DriverAssignedEvent: recipient user ID is required in payload or actor context');
    }
    return recipient.trim();
  }
}

