import { RefundRequestStatus, RefundReasonCategory } from '../../../domain/enums/prisma-enums';
import { Money } from '@shared/domain/value-object/money.vo';
import { RefundRequestId } from '@order/domain/value-objects/refund-request-id.vo';
import { RefundRequest } from '../../../domain/aggregates/refund-request.entity';

export interface RefundRequestPersistenceProps {
  id: string;
  orderId: string;
  paymentId: string | null;
  amount: bigint;
  status: RefundRequestStatus;
  reasonCategory: RefundReasonCategory;
  reasonDetails: string | null;
  rejectionReason: string | null;
  notes: string | null;
  requestedBy: string;
  approvedBy: string | null;
  rejectedBy: string | null;
  restockingFee: bigint | null;
  processedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  version: number;
}

export class RefundRequestPersistenceMapper {
  static toDomain(data: RefundRequestPersistenceProps): RefundRequest {
    return RefundRequest.rehydrate({
      id: RefundRequestId.fromString(data.id),
      orderId: data.orderId,
      paymentId: data.paymentId ?? '',
      amount: Money.fromCents(data.amount),
      status: data.status,
      reasonCategory: data.reasonCategory,
      reasonDetails: data.reasonDetails,
      rejectionReason: data.rejectionReason,
      notes: data.notes,
      requestedBy: data.requestedBy,
      approvedBy: data.approvedBy,
      rejectedBy: data.rejectedBy,
      restockingFee: data.restockingFee ? Money.fromCents(data.restockingFee) : null,
      processedAt: data.processedAt,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
      version: data.version,
    });
  }

  static toPersistence(refundRequest: RefundRequest): RefundRequestPersistenceProps {
    const props = refundRequest.toObject();
    return {
      id: props.id.toString(),
      orderId: props.orderId,
      paymentId: props.paymentId,
      amount: props.amount.cents,
      status: props.status,
      reasonCategory: props.reasonCategory,
      reasonDetails: props.reasonDetails,
      rejectionReason: props.rejectionReason,
      notes: props.notes,
      requestedBy: props.requestedBy,
      approvedBy: props.approvedBy,
      rejectedBy: props.rejectedBy,
      restockingFee: props.restockingFee?.cents ?? null,
      processedAt: props.processedAt,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
      version: props.version,
    };
  }
}

