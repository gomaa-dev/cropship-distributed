import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type EarlyAccessGrantedPayload = {
  planName: string;
};

export class EarlyAccessGrantedEvent extends DomainEvent<EarlyAccessGrantedPayload> {
  readonly eventName = 'EarlyAccessGranted';
}

