import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type DeliveryInTransitPayload = {
  orderId: string;
  driverId: string;
};

export class DeliveryInTransitEvent extends DomainEvent<DeliveryInTransitPayload> {
  readonly eventName = 'DeliveryInTransit';
}

