import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type RefundInitiatedPayload = {
  orderNumber: string;
  userId: string;
  amount: number;
  expectedTimeframe: string;
};

export class RefundInitiatedEvent extends DomainEvent<RefundInitiatedPayload> {
  readonly eventName = 'RefundInitiated';
}

