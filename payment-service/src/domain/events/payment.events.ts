import { DomainEvent, DomainEventOptions } from '../../shared/domain/base/domain-event.base';
import { MoneyProps } from '../value-objects/money.vo';

// Payloads
export interface PaymentCreatedPayload {
  paymentId: string;
  orderId: string;
  amount: MoneyProps;
}
export interface PaymentCapturedPayload {
  paymentId: string;
  transactionId: string;
}
export interface PaymentFailedPayload {
  paymentId: string;
  reason: string;
}
export interface PaymentRefundedPayload {
  paymentId: string;
  refundId: string;
  amount: MoneyProps;
}
export interface ManualPaymentSubmittedPayload {
  paymentId: string;
  submissionId: string;
}
export interface ManualPaymentApprovedPayload {
  paymentId: string;
  submissionId: string;
}
export interface ManualPaymentRejectedPayload {
  paymentId: string;
  submissionId: string;
  reason: string;
}
export interface RemainingPaymentSubmittedPayload {
  paymentId: string;
}
export interface RemainingPaymentApprovedPayload {
  paymentId: string;
}
export interface RemainingPaymentRejectedPayload {
  paymentId: string;
}
export interface PaymentAuditLoggedPayload {
  paymentId: string;
  action: string;
  actorId: string;
}

// Events
export class PaymentCreatedEvent extends DomainEvent<PaymentCreatedPayload> {
  readonly eventName = 'PaymentCreatedEvent';
  constructor(aggregateId: string, payload: PaymentCreatedPayload, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class PaymentCapturedEvent extends DomainEvent<PaymentCapturedPayload> {
  readonly eventName = 'PaymentCapturedEvent';
  constructor(aggregateId: string, payload: PaymentCapturedPayload, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class PaymentFailedEvent extends DomainEvent<PaymentFailedPayload> {
  readonly eventName = 'PaymentFailedEvent';
  constructor(aggregateId: string, payload: PaymentFailedPayload, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class PaymentRefundedEvent extends DomainEvent<PaymentRefundedPayload> {
  readonly eventName = 'PaymentRefundedEvent';
  constructor(aggregateId: string, payload: PaymentRefundedPayload, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class ManualPaymentSubmittedEvent extends DomainEvent<ManualPaymentSubmittedPayload> {
  readonly eventName = 'ManualPaymentSubmittedEvent';
  constructor(aggregateId: string, payload: ManualPaymentSubmittedPayload, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class ManualPaymentApprovedEvent extends DomainEvent<ManualPaymentApprovedPayload> {
  readonly eventName = 'ManualPaymentApprovedEvent';
  constructor(aggregateId: string, payload: ManualPaymentApprovedPayload, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class ManualPaymentRejectedEvent extends DomainEvent<ManualPaymentRejectedPayload> {
  readonly eventName = 'ManualPaymentRejectedEvent';
  constructor(aggregateId: string, payload: ManualPaymentRejectedPayload, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class RemainingPaymentSubmittedEvent extends DomainEvent<RemainingPaymentSubmittedPayload> {
  readonly eventName = 'RemainingPaymentSubmittedEvent';
  constructor(aggregateId: string, payload: RemainingPaymentSubmittedPayload, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class RemainingPaymentApprovedEvent extends DomainEvent<RemainingPaymentApprovedPayload> {
  readonly eventName = 'RemainingPaymentApprovedEvent';
  constructor(aggregateId: string, payload: RemainingPaymentApprovedPayload, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class RemainingPaymentRejectedEvent extends DomainEvent<RemainingPaymentRejectedPayload> {
  readonly eventName = 'RemainingPaymentRejectedEvent';
  constructor(aggregateId: string, payload: RemainingPaymentRejectedPayload, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class PaymentAuditLoggedEvent extends DomainEvent<PaymentAuditLoggedPayload> {
  readonly eventName = 'PaymentAuditLoggedEvent';
  constructor(aggregateId: string, payload: PaymentAuditLoggedPayload, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
