import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';
import { RefundRequest, RefundRequestProps } from '../../domain/aggregates/refund-request.entity';
import { RefundRequestPersistenceMapper, RefundRequestPersistenceProps } from '../../mappers/refund-request-persistence.mapper';

@Injectable()
export class RefundRequestPersistenceStrategy extends BasePersistenceStrategy<
  RefundRequest,
  RefundRequestProps,
  RefundRequestPersistenceProps,
  Prisma.RefundRequestEntityCreateInput,
  Prisma.RefundRequestEntityUpdateInput
> {
  toPrismaCreate(refundRequest: RefundRequest): Prisma.RefundRequestEntityCreateInput {
    const props = RefundRequestPersistenceMapper.toPersistence(refundRequest);

    return {
      id: props.id,
      order: { connect: { id: props.orderId } },
      payment: props.paymentId ? { connect: { id: props.paymentId } } : undefined,
      amount: props.amount,
      reasonCategory: props.reasonCategory,
      reasonDetails: props.reasonDetails,
      status: props.status,
      requestedBy: props.requestedBy,
      approvedBy: props.approvedBy,
      rejectedBy: props.rejectedBy,
      rejectionReason: props.rejectionReason,
      notes: props.notes,
      restockingFee: props.restockingFee,
      createdAt: props.createdAt,
      processedAt: props.processedAt,
      updatedAt: props.updatedAt,
      version: 1,
    };
  }

  toPrismaUpdateWithDiff(
    refundRequest: RefundRequest,
    original: RefundRequestPersistenceProps,
  ): Prisma.RefundRequestEntityUpdateInput {
    const current = RefundRequestPersistenceMapper.toPersistence(refundRequest);

    return this.computeDiff(original, current, {
      immutableFields: ['id', 'orderId', 'paymentId', 'requestedBy', 'createdAt', 'version'],
      includeVersion: true,
    }) as Prisma.RefundRequestEntityUpdateInput;
  }
}


