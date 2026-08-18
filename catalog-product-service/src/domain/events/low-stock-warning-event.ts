import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type LowStockWarningPayload = {
  status: string;
  suggestedReorder: number;
  availableLevel: number;
};

/**
 * LowStockWarning Domain Event
 * Represents lowStockWarning occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class LowStockWarningEvent extends DomainEvent<LowStockWarningPayload> {
  readonly eventName = 'LowStockWarning';
}



