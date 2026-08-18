import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type ProximityAlertPayload = {
  driverId: string;
  orderId: string;
  distanceMeters: number;
  estimatedArrivalSeconds: number;
};

export class ProximityAlertEvent extends DomainEvent<ProximityAlertPayload> {
  readonly eventName = 'ProximityAlert';
}

