import * as crypto from 'crypto';

import { Money } from '@shared/domain/value-object/money.vo';

import { RefundStatus } from '../../enums/refund-status.enum';

export interface RefundTransactionProps {
  id: string;
  paymentId: string;
  amount: Money;
  status: RefundStatus;
  refundRequestId: string | null;
  reason: string | null;
  restockingFeeApplied: boolean;
  restockingFeeAmount: Money | null;
  adminNote: string | null;
  initiatedBy: string;
  initiatedAt: Date;
  completedAt: Date | null;
}

export class RefundTransaction {
  private constructor(private readonly _props: RefundTransactionProps) {}

  static create(props: {
    paymentId: string;
    amount: Money;
    refundRequestId: string | null;
    reason: string | null;
    restockingFeeApplied: boolean;
    restockingFeeAmount: Money | null;
    initiatedBy: string;
  }): RefundTransaction {
    return new RefundTransaction({
      ...props,
      id: crypto.randomUUID(),
      status: RefundStatus.PENDING,
      adminNote: null,
      initiatedAt: new Date(),
      completedAt: null,
    });
  }

  static rehydrate(props: RefundTransactionProps): RefundTransaction {
    return new RefundTransaction(props);
  }

  complete(adminNote: string): void {
    this._props.status = RefundStatus.COMPLETED;
    this._props.adminNote = adminNote;
    this._props.completedAt = new Date();
  }

  reject(reason: string): void {
    this._props.status = RefundStatus.REJECTED;
    this._props.adminNote = reason;
  }

  get id(): string { return this._props.id; }
  get paymentId(): string { return this._props.paymentId; }
  get amount(): Money { return this._props.amount; }
  get status(): RefundStatus { return this._props.status; }
  get refundRequestId(): string | null { return this._props.refundRequestId; }
  get reason(): string | null { return this._props.reason; }
  get restockingFeeApplied(): boolean { return this._props.restockingFeeApplied; }
  get restockingFeeAmount(): Money | null { return this._props.restockingFeeAmount; }
  get adminNote(): string | null { return this._props.adminNote; }
  get initiatedBy(): string { return this._props.initiatedBy; }
  get initiatedAt(): Date { return this._props.initiatedAt; }
  get completedAt(): Date | null { return this._props.completedAt; }

  toObject(): RefundTransactionProps {
    return { ...this._props };
  }
}

