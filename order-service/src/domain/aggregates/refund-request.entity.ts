import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';
import { Money } from '@shared/domain/value-object/money.vo';
import { RefundRequestId } from '@shared/domain/value-object/refund-request-id.vo';

import { RefundReasonCategory, RefundRequestStatus } from '../enums/prisma-enums';

import {
  RefundApprovedEvent,
  RefundRejectedEvent,
  RefundRequestedEvent,
} from '../events/refund-request.events';
import {
  RefundRequestInvalidStateException,
  RestockingFeeExceedsRefundException,
  RestockingFeeNotesRequiredException,
} from '../exceptions/refund-request.exceptions';

export interface CreateRefundRequestCommand {
  orderId: string;
  orderNumber: string;
  userId: string;
  paymentId: string;
  amount: Money;
  reasonCategory: RefundReasonCategory;
  reasonDetails?: string;
  requestedBy: string;
}

export interface ApproveRefundCommand {
  adminId: string;
  notes?: string;
  restockingFee?: Money;
}

export interface RejectRefundCommand {
  adminId: string;
  reason: string;
  notes?: string;
}

export interface RefundRequestProps {
  id: RefundRequestId;
  orderId: string;
  paymentId: string;
  amount: Money;
  status: RefundRequestStatus;
  reasonCategory: RefundReasonCategory;
  reasonDetails: string | null;
  rejectionReason: string | null;
  notes: string | null;
  requestedBy: string;
  approvedBy: string | null;
  rejectedBy: string | null;
  restockingFee: Money | null;
  processedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  version: number;
}

export class RefundRequest extends BaseAggregateRoot<RefundRequestProps> {
  private constructor(private readonly _props: RefundRequestProps) {
    super();
    this.hydrateVersion(_props.version);
  }

  static create(command: CreateRefundRequestCommand): RefundRequest {
    const id = RefundRequestId.create();
    const now = new Date();

    const refundRequest = new RefundRequest({
      id,
      orderId: command.orderId,
      paymentId: command.paymentId,
      amount: command.amount,
      status: RefundRequestStatus.PENDING,
      reasonCategory: command.reasonCategory,
      reasonDetails: command.reasonDetails ?? null,
      rejectionReason: null,
      notes: null,
      requestedBy: command.requestedBy,
      approvedBy: null,
      rejectedBy: null,
      restockingFee: null,
      processedAt: null,
      createdAt: now,
      updatedAt: now,
      version: 1,
    });

    const aggregateId = id.toString();
    refundRequest.addEvent(
      new RefundRequestedEvent(aggregateId, {
        orderNumber: command.orderNumber,
        userId: command.userId,
        amount: Number(command.amount.cents),
        reason: command.reasonDetails ?? 'No reason provided',
        reasonCategory: command.reasonCategory,
        requestedBy: command.requestedBy,
      }),
    );

    return refundRequest;
  }

  static rehydrate(props: RefundRequestProps): RefundRequest {
    return new RefundRequest(props);
  }

  approve(command: ApproveRefundCommand): void {
    if (this._props.status !== RefundRequestStatus.PENDING) {
      throw new RefundRequestInvalidStateException({
        status: this._props.status,
        message: `Cannot approve refund in ${this._props.status} status`,
      });
    }

    if (command.restockingFee && command.restockingFee.cents > 0n) {
      if (!command.notes || !command.notes.trim()) {
        throw new RestockingFeeNotesRequiredException();
      }
    }

    if (command.restockingFee && command.restockingFee.isGreaterThanOrEqual(this._props.amount)) {
      throw new RestockingFeeExceedsRefundException({
        restockingFee: command.restockingFee.toString(),
        refundAmount: this._props.amount.toString(),
      });
    }

    const now = new Date();
    this._props.status = RefundRequestStatus.APPROVED;
    this._props.approvedBy = command.adminId;
    this._props.notes = command.notes ?? null;
    this._props.restockingFee = command.restockingFee ?? null;
    this._props.processedAt = now;
    this._props.updatedAt = now;

    const aggregateId = this.id.toString();
    this.addEvent(
      new RefundApprovedEvent(aggregateId, {
        orderId: this._props.orderId,
        paymentId: this._props.paymentId,
        amount: Number(this.effectiveRefundAmount.cents),
        currency: this._props.amount.currency,
        approvedBy: command.adminId,
      }),
    );
  }

  reject(command: RejectRefundCommand): void {
    if (this._props.status !== RefundRequestStatus.PENDING) {
      throw new RefundRequestInvalidStateException({
        status: this._props.status,
        message: `Cannot reject refund in ${this._props.status} status`,
      });
    }

    const now = new Date();
    this._props.status = RefundRequestStatus.REJECTED;
    this._props.rejectedBy = command.adminId;
    this._props.rejectionReason = command.reason;
    this._props.notes = command.notes ?? null;
    this._props.processedAt = now;
    this._props.updatedAt = now;

    const aggregateId = this.id.toString();
    this.addEvent(
      new RefundRejectedEvent(aggregateId, {
        orderId: this._props.orderId,
        reason: command.reason,
        rejectedBy: command.adminId,
      }),
    );
  }

  markCompleted(): void {
    this._props.status = RefundRequestStatus.COMPLETED;
    this._props.processedAt = new Date();
    this._props.updatedAt = new Date();
  }

  markFailed(): void {
    this._props.status = RefundRequestStatus.FAILED;
    this._props.updatedAt = new Date();
  }

  get id(): RefundRequestId {
    return this._props.id;
  }

  get orderId(): string {
    return this._props.orderId;
  }

  get paymentId(): string {
    return this._props.paymentId;
  }

  get amount(): Money {
    return this._props.amount;
  }

  get status(): RefundRequestStatus {
    return this._props.status;
  }

  get reasonCategory(): RefundReasonCategory {
    return this._props.reasonCategory;
  }

  get reasonDetails(): string | null {
    return this._props.reasonDetails;
  }

  get rejectionReason(): string | null {
    return this._props.rejectionReason;
  }

  get notes(): string | null {
    return this._props.notes;
  }

  get requestedBy(): string {
    return this._props.requestedBy;
  }

  get approvedBy(): string | null {
    return this._props.approvedBy;
  }

  get rejectedBy(): string | null {
    return this._props.rejectedBy;
  }

  get restockingFee(): Money | null {
    return this._props.restockingFee;
  }

  get processedAt(): Date | null {
    return this._props.processedAt;
  }

  get effectiveRefundAmount(): Money {
    if (!this._props.restockingFee) {
      return this._props.amount;
    }
    return this._props.amount.subtract(this._props.restockingFee);
  }

  get createdAt(): Date {
    return this._props.createdAt;
  }

  get updatedAt(): Date {
    return this._props.updatedAt;
  }

  override get version(): number {
    return this._props.version;
  }

  toObject(): RefundRequestProps {
    return { ...this._props };
  }

  getOriginalState(): RefundRequestProps {
    return { ...this._props };
  }
}

