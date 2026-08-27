import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';
import { Money } from '@shared/domain/value-object/money.vo';
import { PaymentId } from '@shared/domain/value-object/payment-id.vo';
import {
  PaymentStatus,
  RefundStatus,
  PaymentTransactionType,
} from '../enums/prisma-enums';

import { PaymentAuditEntry } from './entities/payment-audit-entry.entity';
import { RefundTransaction } from './entities/refund-transaction.entity';
import { PaymentTransaction, PaymentTransactionProps } from './entities/payment-transaction.entity';
import { ManualPaymentRequestedEvent } from '../events/manual-payment-requested.event';
import { ManualPaymentSubmittedEvent } from '../events/manual-payment-submitted.event';
import { ManualPaymentConfirmedEvent } from '../events/manual-payment-confirmed.event';
import { ManualPaymentRejectedEvent } from '../events/manual-payment-rejected.event';
import { RemainingPaymentRequestedEvent } from '../events/remaining-payment-requested.event';
import { RemainingPaymentSubmittedEvent } from '../events/remaining-payment-submitted.event';
import { RemainingPaymentConfirmedEvent } from '../events/remaining-payment-confirmed.event';
import { RemainingPaymentRejectedEvent } from '../events/remaining-payment-rejected.event';
import { PaymentFailedEvent } from '../events/payment-failed.event';
import { RefundInitiatedEvent } from '../events/refund-initiated.event';
import { RefundCompletedEvent } from '../events/refund-completed.event';
import { RefundRejectedEvent } from '../events/refund-rejected.event';
import { PaymentDisputedEvent } from '../events/payment-disputed.event';
import {
  InvalidPaymentStateException,
  RefundExceedsBalanceException,
  PaymentMissingOrderIdException,
  PaymentMissingCustomerIdException,
  InvalidAuthorizedAmountException,
} from '../exceptions/payment.exceptions';
import { NotFoundException } from '@nestjs/common';

export interface PaymentProps {
  id: PaymentId;
  orderId: string;
  customerId: string;
  authorizedAmount: Money;
  capturedAmount: Money;
  refundedAmount: Money;
  status: PaymentStatus;

  // Manual payment lifecycle timestamps
  manualPaymentRequestedAt?: Date | null;
  manualPaymentConfirmedAt?: Date | null;
  manualPaymentConfirmedBy?: string | null;
  manualPaymentRejectedAt?: Date | null;
  manualPaymentRejectionReason?: string | null;

  remainingPaymentRequestedAt?: Date | null;
  remainingPaymentConfirmedAt?: Date | null;
  remainingPaymentConfirmedBy?: string | null;
  remainingPaymentRejectedAt?: Date | null;
  remainingPaymentRejectionReason?: string | null;

  createdAt: Date;
  updatedAt: Date;
  transactions: PaymentTransaction[];
  auditEntries: PaymentAuditEntry[];
  refunds: RefundTransaction[];
  version: number;
}

export interface PaymentPersistenceProps {
  id: string;
  orderId: string;
  customerId: string;
  authorizedAmount: bigint;
  capturedAmount: bigint;
  refundedAmount: bigint;
  currency: string;
  status: PaymentStatus;

  manualPaymentRequestedAt: Date | null;
  manualPaymentConfirmedAt: Date | null;
  manualPaymentConfirmedBy: string | null;
  manualPaymentRejectedAt: Date | null;
  manualPaymentRejectionReason: string | null;
  remainingPaymentRequestedAt: Date | null;
  remainingPaymentConfirmedAt: Date | null;
  remainingPaymentConfirmedBy: string | null;
  remainingPaymentRejectedAt: Date | null;
  remainingPaymentRejectionReason: string | null;

  createdAt: Date;
  updatedAt: Date;
  version: number;
  transactions?: any[]; // for Strategy diffing
}

export class Payment extends BaseAggregateRoot<PaymentProps> {
  private constructor(private readonly _props: PaymentProps) {
    super();
    this.hydrateVersion(_props.version);
    this.validateInvariants();
  }

  static create(props: {
    orderId: string;
    customerId: string;
    amount: Money;
  }): Payment {
    const payment = new Payment({
      id: PaymentId.create(),
      orderId: props.orderId,
      customerId: props.customerId,
      authorizedAmount: props.amount,
      capturedAmount: Money.zero(props.amount.currency),
      refundedAmount: Money.zero(props.amount.currency),
      status: PaymentStatus.PENDING,
      createdAt: new Date(),
      updatedAt: new Date(),
      transactions: [],
      auditEntries: [],
      refunds: [],
      version: 1,
    });

    return payment;
  }

  static rehydrate(props: PaymentProps): Payment {
    return new Payment(props);
  }

  get id(): PaymentId { return this._props.id; }
  get status(): PaymentStatus { return this._props.status; }
  get orderId(): string { return this._props.orderId; }
  get customerId(): string { return this._props.customerId; }
  get authorizedAmount(): Money { return this._props.authorizedAmount; }
  get capturedAmount(): Money { return this._props.capturedAmount; }
  get refundedAmount(): Money { return this._props.refundedAmount; }
  get manualPaymentRequestedAt(): Date | null | undefined { return this._props.manualPaymentRequestedAt; }
  get manualPaymentConfirmedAt(): Date | null | undefined { return this._props.manualPaymentConfirmedAt; }
  get manualPaymentConfirmedBy(): string | null | undefined { return this._props.manualPaymentConfirmedBy; }
  get manualPaymentRejectedAt(): Date | null | undefined { return this._props.manualPaymentRejectedAt; }
  get manualPaymentRejectionReason(): string | null | undefined { return this._props.manualPaymentRejectionReason; }
  get remainingPaymentRequestedAt(): Date | null | undefined { return this._props.remainingPaymentRequestedAt; }
  get remainingPaymentConfirmedAt(): Date | null | undefined { return this._props.remainingPaymentConfirmedAt; }
  get remainingPaymentConfirmedBy(): string | null | undefined { return this._props.remainingPaymentConfirmedBy; }
  get remainingPaymentRejectedAt(): Date | null | undefined { return this._props.remainingPaymentRejectedAt; }
  get remainingPaymentRejectionReason(): string | null | undefined { return this._props.remainingPaymentRejectionReason; }
  get createdAt(): Date { return this._props.createdAt; }
  get updatedAt(): Date { return this._props.updatedAt; }
  get transactions(): ReadonlyArray<PaymentTransaction> { return [...this._props.transactions]; }
  get auditEntries(): ReadonlyArray<PaymentAuditEntry> { return [...this._props.auditEntries]; }
  get refunds(): ReadonlyArray<RefundTransaction> { return [...this._props.refunds]; }

  requestManualPayment(adminId: string, paymentDeadline: Date, orderNumber: string, targetId?: string): void {
    const previousStatus = this._props.status;
    this._props.status = PaymentStatus.PENDING;
    this._props.manualPaymentRequestedAt = new Date();
    this.touch();
    this.addAuditEntry(previousStatus, PaymentStatus.PENDING, adminId);

    this.addEvent(
      new ManualPaymentRequestedEvent(this.id.toString(), {
        orderId: this.orderId,
        customerId: this.customerId,
        targetId: targetId || this.customerId,
        adminId,
        paymentDeadline,
        orderNumber,
      }),
    );
  }

  submitManualPayment(transaction: PaymentTransaction, isSplit: boolean = true, userId?: string): void {
    if (transaction.type !== PaymentTransactionType.DEPOSIT) {
      throw new Error('Invalid payment transaction type for initial payment');
    }
    
    const targetStatus = isSplit ? PaymentStatus.DEPOSIT_SUBMITTED : PaymentStatus.FULL_PAYMENT_SUBMITTED;
    const previousStatus = this._props.status;
    this._props.status = targetStatus;
    this._props.transactions.push(transaction);
    this.touch();
    this.addAuditEntry(previousStatus, targetStatus, userId || this.customerId);

    this.addEvent(
      new ManualPaymentSubmittedEvent(this.id.toString(), {
        orderId: this.orderId,
        customerId: this.customerId,
        userId: userId || undefined,
      }),
    );
  }

  confirmManualPayment(adminId: string, targetId?: string): void {
    if (
      this._props.status !== PaymentStatus.DEPOSIT_SUBMITTED &&
      this._props.status !== PaymentStatus.FULL_PAYMENT_SUBMITTED
    ) {
      throw new InvalidPaymentStateException({
        status: this._props.status,
        expected: [PaymentStatus.DEPOSIT_SUBMITTED, PaymentStatus.FULL_PAYMENT_SUBMITTED],
      });
    }

    const isSplit = this._props.status === PaymentStatus.DEPOSIT_SUBMITTED;
    const targetStatus = isSplit ? PaymentStatus.DEPOSIT_CONFIRMED : PaymentStatus.FULL_PAYMENT_CONFIRMED;

    const previousStatus = this._props.status;
    this._props.status = targetStatus;
    this._props.capturedAmount = this._props.authorizedAmount;
    this._props.manualPaymentConfirmedAt = new Date();
    this._props.manualPaymentConfirmedBy = adminId;
    this.touch();
    this.addAuditEntry(previousStatus, targetStatus, adminId);

    this.addEvent(
      new ManualPaymentConfirmedEvent(this.id.toString(), {
        orderId: this.orderId,
        customerId: this.customerId,
        targetId: targetId || this.customerId,
        adminId,
        amount: Number(this._props.capturedAmount.cents),
      }),
    );
  }

  rejectManualPayment(params: {
    reason: string;
    adminId: string;
    targetId?: string;
  }): void {
    const isFullPayment = this._props.status === PaymentStatus.FULL_PAYMENT_SUBMITTED;
    const targetStatus = isFullPayment ? PaymentStatus.FULL_PAYMENT_REJECTED : PaymentStatus.DEPOSIT_REJECTED;

    const previousStatus = this._props.status;
    this._props.status = targetStatus;
    this._props.manualPaymentRejectedAt = new Date();
    this._props.manualPaymentRejectionReason = params.reason;
    this.touch();
    this.addAuditEntry(previousStatus, targetStatus, params.adminId, {
      reason: params.reason,
    });

    this.addEvent(
      new ManualPaymentRejectedEvent(this.id.toString(), {
        orderId: this.orderId,
        customerId: this.customerId,
        targetId: params.targetId || this.customerId,
        adminId: params.adminId,
        reason: params.reason,
      }),
    );
  }

  requestRemainingPayment(remainingAmount: Money, targetId?: string): void {
    this._props.status = PaymentStatus.REMAINING_REQUESTED;
    this._props.remainingPaymentRequestedAt = new Date();
    this._props.authorizedAmount = this._props.authorizedAmount.add(remainingAmount);
    
    this.touch();
    this.addAuditEntry(null, PaymentStatus.REMAINING_REQUESTED, 'SYSTEM');

    this.addEvent(
      new RemainingPaymentRequestedEvent(this.id.toString(), {
        orderId: this.orderId,
        customerId: this.customerId,
        targetId: targetId || this.customerId,
        amount: Number(remainingAmount.cents),
        currency: remainingAmount.currency,
      }),
    );
  }

  submitRemainingPayment(transaction: PaymentTransaction, userId?: string): void {
    if (transaction.type !== PaymentTransactionType.REMAINING) {
      throw new Error('Invalid payment transaction type for remaining payment');
    }

    const previousStatus = this._props.status;
    this._props.status = PaymentStatus.REMAINING_SUBMITTED;
    this._props.transactions.push(transaction);
    this.touch();
    this.addAuditEntry(previousStatus, PaymentStatus.REMAINING_SUBMITTED, userId || this.customerId);

    this.addEvent(
      new RemainingPaymentSubmittedEvent(this.id.toString(), {
        orderId: this.orderId,
        customerId: this.customerId,
        userId: userId || undefined,
      }),
    );
  }

  confirmRemainingPayment(adminId: string, targetId?: string): void {
    if (this._props.status !== PaymentStatus.REMAINING_SUBMITTED) {
      throw new InvalidPaymentStateException({
        status: this._props.status,
        expected: [PaymentStatus.REMAINING_SUBMITTED],
      });
    }

    const remainingAmount = this._props.authorizedAmount.subtract(this._props.capturedAmount);
    const previousStatus = this._props.status;
    this._props.status = PaymentStatus.REMAINING_CONFIRMED;
    this._props.capturedAmount = this._props.authorizedAmount;
    this._props.remainingPaymentConfirmedAt = new Date();
    this._props.remainingPaymentConfirmedBy = adminId;
    this.touch();
    this.addAuditEntry(previousStatus, PaymentStatus.REMAINING_CONFIRMED, adminId);

    this.addEvent(
      new RemainingPaymentConfirmedEvent(this.id.toString(), {
        orderId: this.orderId,
        customerId: this.customerId,
        targetId: targetId || this.customerId,
        adminId,
        amount: Number(remainingAmount.cents),
      }),
    );
  }

  rejectRemainingPayment(params: {
    reason: string;
    adminId: string;
    targetId?: string;
  }): void {
    const previousStatus = this._props.status;
    this._props.status = PaymentStatus.REMAINING_REJECTED;
    this._props.remainingPaymentRejectedAt = new Date();
    this._props.remainingPaymentRejectionReason = params.reason;
    this.touch();
    this.addAuditEntry(previousStatus, PaymentStatus.REMAINING_REJECTED, params.adminId, {
      reason: params.reason,
    });

    this.addEvent(
      new RemainingPaymentRejectedEvent(this.id.toString(), {
        orderId: this.orderId,
        customerId: this.customerId,
        targetId: params.targetId || this.customerId,
        adminId: params.adminId,
        reason: params.reason,
      }),
    );
  }

  fail(
    errorCode: string,
    errorMessage: string | null,
    actorId: string,
  ): void {
    const previousStatus = this._props.status;
    const isFullPayment = this._props.status === PaymentStatus.FULL_PAYMENT_SUBMITTED;
    const targetStatus = isFullPayment ? PaymentStatus.FULL_PAYMENT_REJECTED : PaymentStatus.DEPOSIT_REJECTED;
    this._props.status = targetStatus;
    this.touch();

    this.addAuditEntry(previousStatus, targetStatus, actorId);

    const aggregateId = this.id.toString();
    this.addEvent(
      new PaymentFailedEvent(
        aggregateId,
        {
          orderId: this.orderId,
          customerId: this.customerId,
          errorCode,
          errorMessage,
        },
        { userId: actorId },
      ),
    );
  }

  void(reason: string, actorId: string): void {
    const previousStatus = this._props.status;
    const isFullPayment = this._props.status === PaymentStatus.FULL_PAYMENT_SUBMITTED;
    const targetStatus = isFullPayment ? PaymentStatus.FULL_PAYMENT_REJECTED : PaymentStatus.DEPOSIT_REJECTED;
    this._props.status = targetStatus;
    this.touch();

    this.addAuditEntry(previousStatus, targetStatus, actorId, { reason });
    // No specific event for void yet, could add one if needed
  }

  initiateRefund(refundTransaction: RefundTransaction, actorId: string): void {
    this.ensureCanBeRefunded();
    this.ensureRefundDoesNotExceedCaptured(refundTransaction.amount);

    this._props.refunds.push(refundTransaction);
    this.touch();
    this.addAuditEntry(this._props.status, this._props.status, actorId, {
      action: 'REFUND_INITIATED',
      refundId: refundTransaction.id,
    });

    this.addEvent(
      new RefundInitiatedEvent(this.id.toString(), {
        refundId: refundTransaction.id,
        refundRequestId: refundTransaction.refundRequestId,
        customerId: this.customerId,
        amount: Number(refundTransaction.amount.cents),
        currency: refundTransaction.amount.currency,
        reason: refundTransaction.reason,
      }),
    );
  }

  completeRefund(refundId: string, adminNote: string, actorId: string): void {
    const refund = this._props.refunds.find(r => r.id === refundId);
    if (!refund) throw new NotFoundException(`Refund ${refundId} not found`);

    refund.complete(adminNote);
    
    const previousStatus = this._props.status;
    this._props.refundedAmount = this._props.refundedAmount.add(refund.amount);

    if (this._props.refundedAmount.equals(this._props.capturedAmount)) {
      this._props.status = PaymentStatus.REFUNDED;
    }

    this.touch();
    this.addAuditEntry(previousStatus, this._props.status, actorId, {
      action: 'REFUND_COMPLETED',
      refundId,
      adminNote,
    });

    this.addEvent(
      new RefundCompletedEvent(this.id.toString(), {
        refundId: refund.id,
        refundRequestId: refund.refundRequestId,
        customerId: this.customerId,
        adminNote,
        amount: Number(refund.amount.cents),
        currency: refund.amount.currency,
      }),
    );

    this.validateInvariants();
  }

  rejectRefund(refundId: string, reason: string, actorId: string): void {
    const refund = this._props.refunds.find(r => r.id === refundId);
    if (!refund) throw new NotFoundException(`Refund ${refundId} not found`);

    refund.reject(reason);

    this.touch();
    this.addAuditEntry(this._props.status, this._props.status, actorId, {
      action: 'REFUND_REJECTED',
      refundId: refund.id,
      reason,
    });

    this.addEvent(
      new RefundRejectedEvent(this.id.toString(), {
        refundId: refund.id,
        refundRequestId: refund.refundRequestId,
        customerId: this.customerId,
        reason,
      }),
    );
  }

  markDisputed(reason: string, amount: Money, actorId: string): void {
    this.addAuditEntry(this._props.status, this._props.status, actorId, {
      action: 'DISPUTE_RECORDED',
      reason,
      amount: amount.cents.toString(),
    });

    const aggregateId = this.id.toString();
    this.addEvent(
      new PaymentDisputedEvent(aggregateId, {
        orderId: this.orderId,
        reason,
        amount: Number(amount.cents),
      }),
    );
    this.validateInvariants();
  }

  private ensureCanBeRefunded(): void {
    if (
      ![
        PaymentStatus.FULL_PAYMENT_CONFIRMED,
        PaymentStatus.REFUNDED,
        PaymentStatus.DEPOSIT_CONFIRMED,
        PaymentStatus.REMAINING_CONFIRMED,
      ].includes(this._props.status)
    ) {
      throw new InvalidPaymentStateException({
        status: this._props.status,
        expected: [
          PaymentStatus.FULL_PAYMENT_CONFIRMED,
          PaymentStatus.DEPOSIT_CONFIRMED,
          PaymentStatus.REMAINING_CONFIRMED,
        ],
      });
    }
  }

  private ensureRefundDoesNotExceedCaptured(amount: Money): void {
    const totalRefunded = this._props.refundedAmount.add(amount);
    if (totalRefunded.isGreaterThan(this._props.capturedAmount)) {
      throw new RefundExceedsBalanceException({
        amount: amount.toString(),
        captured: this._props.capturedAmount.toString(),
      });
    }
  }

  private addAuditEntry(
    previousStatus: string | null,
    newStatus: string,
    actorId: string,
    metadata: any = null,
  ): void {
    const entry = PaymentAuditEntry.create({
      previousStatus,
      newStatus,
      actorId,
      actorType: actorId === 'system' || actorId === 'webhook' ? 'system' : 'user',
      gatewayRequest: metadata,
      gatewayResponse: null,
    });
    this._props.auditEntries.push(entry);
  }

  private validateInvariants(): void {
    if (!this._props.orderId) throw new PaymentMissingOrderIdException({ required: true });
    if (!this._props.customerId) throw new PaymentMissingCustomerIdException({ required: true });
    if (this._props.authorizedAmount.cents <= 0n) {
      throw new InvalidAuthorizedAmountException({
        amount: this._props.authorizedAmount.toString(),
      });
    }
  }

  private touch(): void {
    this._props.updatedAt = new Date();
  }

  toObject(): PaymentProps {
    return {
      ...this._props,
      transactions: [...this._props.transactions],
      auditEntries: [...this._props.auditEntries],
      refunds: [...this._props.refunds],
    };
  }

  getOriginalState(): PaymentProps {
    return {
      ...this._props,
      transactions: [...this._props.transactions],
      auditEntries: [...this._props.auditEntries],
      refunds: [...this._props.refunds],
    };
  }

  toPersistence(): PaymentPersistenceProps {
    return {
      id: this._props.id.toString(),
      orderId: this._props.orderId,
      customerId: this._props.customerId,
      authorizedAmount: this._props.authorizedAmount.cents,
      capturedAmount: this._props.capturedAmount.cents,
      refundedAmount: this._props.refundedAmount.cents,
      currency: this._props.authorizedAmount.currency,
      status: this._props.status,
      manualPaymentRequestedAt: this._props.manualPaymentRequestedAt ?? null,
      manualPaymentConfirmedAt: this._props.manualPaymentConfirmedAt ?? null,
      manualPaymentConfirmedBy: this._props.manualPaymentConfirmedBy ?? null,
      manualPaymentRejectedAt: this._props.manualPaymentRejectedAt ?? null,
      manualPaymentRejectionReason: this._props.manualPaymentRejectionReason ?? null,
      remainingPaymentRequestedAt: this._props.remainingPaymentRequestedAt ?? null,
      remainingPaymentConfirmedAt: this._props.remainingPaymentConfirmedAt ?? null,
      remainingPaymentConfirmedBy: this._props.remainingPaymentConfirmedBy ?? null,
      remainingPaymentRejectedAt: this._props.remainingPaymentRejectedAt ?? null,
      remainingPaymentRejectionReason: this._props.remainingPaymentRejectionReason ?? null,
      createdAt: this._props.createdAt,
      updatedAt: this._props.updatedAt,
      version: this.version,
      transactions: this._props.transactions.map(d => d.toPersistence()),
    };
  }
}


