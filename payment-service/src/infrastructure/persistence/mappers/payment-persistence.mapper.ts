import { Prisma } from '@prisma/client';
import { PaymentEntitySchema } from 'generated/zod';

import { Money } from '@shared/domain/value-object/money.vo';
import { PaymentId } from '@shared/domain/value-object/payment-id.vo';

import { PaymentStatus } from '../../../domain/enums/payment-status.enum';
import { Payment } from '../../../domain/aggregates/payment.aggregate';
import { PaymentAuditEntryPersistenceMapper } from './payment-audit-entry-persistence.mapper';
import { PaymentTransactionPersistenceMapper } from './payment-transaction-persistence.mapper';
import { RefundTransactionPersistenceMapper } from './refund-transaction-persistence.mapper';

export type PaymentWithRelations = Prisma.PaymentEntityGetPayload<{
  include: {
    transactions: true;
    auditEntries: true;
    refunds: true;
  };
}>;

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
  transactions: any[];
  auditEntries: any[];
  refunds: any[];
}

export class PaymentPersistenceMapper {
  /**
   * PERSISTENCE -> DOMAIN
   */
  static toDomain(raw: unknown): Payment {
    const validated = PaymentEntitySchema.parse(raw);
    const data = raw as PaymentWithRelations;

    return Payment.rehydrate({
      id: PaymentId.fromString(validated.id),
      orderId: validated.orderId,
      customerId: validated.customerId,
      authorizedAmount: Money.fromCents(validated.authorizedAmount, validated.currency),
      capturedAmount: Money.fromCents(validated.capturedAmount, validated.currency),
      refundedAmount: Money.fromCents(validated.refundedAmount, validated.currency),
      status: validated.status as PaymentStatus,
      manualPaymentRequestedAt: validated.manualPaymentRequestedAt ?? null,
      manualPaymentConfirmedAt: validated.manualPaymentConfirmedAt ?? null,
      manualPaymentConfirmedBy: validated.manualPaymentConfirmedBy ?? null,
      manualPaymentRejectedAt: validated.manualPaymentRejectedAt ?? null,
      manualPaymentRejectionReason: validated.manualPaymentRejectionReason ?? null,
      remainingPaymentRequestedAt: validated.remainingPaymentRequestedAt ?? null,
      remainingPaymentConfirmedAt: validated.remainingPaymentConfirmedAt ?? null,
      remainingPaymentConfirmedBy: validated.remainingPaymentConfirmedBy ?? null,
      remainingPaymentRejectedAt: validated.remainingPaymentRejectedAt ?? null,
      remainingPaymentRejectionReason: validated.remainingPaymentRejectionReason ?? null,
      createdAt: validated.createdAt,
      updatedAt: validated.updatedAt,
      transactions: (data.transactions || []).map((transaction) =>
        PaymentTransactionPersistenceMapper.toDomain(transaction),
      ),
      auditEntries: (data.auditEntries || []).map((entry) =>
        PaymentAuditEntryPersistenceMapper.toDomain(entry),
      ),
      refunds: (data.refunds || []).map((refund) =>
        RefundTransactionPersistenceMapper.toDomain(refund),
      ),
      version: validated.version,
    });
  }

  static toDomainMany(raw: unknown[]): Payment[] {
    return raw.map((i) => this.toDomain(i));
  }

  /**
   * DOMAIN -> PERSISTENCE
   */
  static toPersistence(payment: Payment): PaymentPersistenceProps {
    const props = payment.toPersistence();
    return {
      ...props,
      transactions: payment.transactions.map((transaction) =>
        PaymentTransactionPersistenceMapper.toPersistence(transaction),
      ),
      auditEntries: payment.auditEntries.map((entry) =>
        PaymentAuditEntryPersistenceMapper.toPersistence(entry),
      ),
      refunds: payment.refunds.map((refund) =>
        RefundTransactionPersistenceMapper.toPersistence(refund),
      ),
    };
  }
}


