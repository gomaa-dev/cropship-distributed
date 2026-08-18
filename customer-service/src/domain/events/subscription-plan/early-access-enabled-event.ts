import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type EarlyAccessEnabledPayload = {
  planName: string;
};

export class EarlyAccessEnabledEvent extends DomainEvent<EarlyAccessEnabledPayload> {
  readonly eventName = 'EarlyAccessEnabled';
}

