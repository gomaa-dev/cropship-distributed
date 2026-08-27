import { Money } from '@shared/domain/value-object/money.vo';

import { RefundStatus } from '../../../domain/enums/refund-status.enum';
import { RefundTransaction } from '../../../domain/aggregates/entities/refund-transaction.entity';

export interface RefundTransactionPersistenceProps {
  id: string;
  paymentId: string;
  amount: bigint;
  currency: string;
  status: RefundStatus;
  refundRequestId: string | null;
  reason: string | null;
  restockingFeeApplied: boolean;
  restockingFeeAmount: bigint | null;
  adminNote: string | null;
  initiatedBy: string;
  initiatedAt: Date;
  completedAt: Date | null;
}

export class RefundTransactionPersistenceMapper {
  static toDomain(raw: any): RefundTransaction {
    return RefundTransaction.rehydrate({
      id: raw.id,
      paymentId: raw.paymentId,
      amount: Money.fromCents(raw.amount, raw.currency),
      status: raw.status as RefundStatus,
      refundRequestId: raw.refundRequestId,
      reason: raw.reason,
      restockingFeeApplied: raw.restockingFeeApplied,
      restockingFeeAmount: raw.restockingFeeAmount
        ? Money.fromCents(raw.restockingFeeAmount, raw.currency)
        : null,
      adminNote: raw.adminNote,
      initiatedBy: raw.initiatedBy,
      initiatedAt: raw.initiatedAt,
      completedAt: raw.completedAt,
    });
  }

  /**
   * DOMAIN -> PERSISTENCE
   * Uses the Standardized Type Protocol: returns PersistenceProps
   */
  static toPersistence(refund: RefundTransaction): RefundTransactionPersistenceProps {
    return {
      id: refund.id,
      paymentId: refund.paymentId,
      amount: refund.amount.cents,
      currency: refund.amount.currency,
      status: refund.status,
      refundRequestId: refund.refundRequestId,
      reason: refund.reason,
      restockingFeeApplied: refund.restockingFeeApplied,
      restockingFeeAmount: refund.restockingFeeAmount?.cents ?? null,
      adminNote: refund.adminNote,
      initiatedBy: refund.initiatedBy,
      initiatedAt: refund.initiatedAt,
      completedAt: refund.completedAt,
    };
  }
}


