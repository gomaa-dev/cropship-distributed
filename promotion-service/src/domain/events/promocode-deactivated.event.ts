import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type PromoCodeDeactivatedPayload = {
  code: string;
  reason: string;
};

export class PromoCodeDeactivatedEvent extends DomainEvent<PromoCodeDeactivatedPayload> {
  readonly eventName = 'PromoCodeDeactivated';
}

