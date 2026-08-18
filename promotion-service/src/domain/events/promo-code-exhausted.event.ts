import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type PromoCodeExhaustedPayload = {
  code: string;
};

export class PromoCodeExhaustedEvent extends DomainEvent<PromoCodeExhaustedPayload> {
  readonly eventName = 'PromoCodeExhausted';
}

