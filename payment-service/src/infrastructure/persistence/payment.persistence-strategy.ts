import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';

import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';

import {
  Payment,
  PaymentPersistenceProps,
  PaymentProps,
} from '../../domain/aggregates/payment.aggregate';
import { PaymentPersistenceMapper } from './mappers/payment-persistence.mapper';

@Injectable()
export class PaymentPersistenceStrategy extends BasePersistenceStrategy<
  Payment,
  PaymentProps,
  PaymentPersistenceProps,
  Prisma.PaymentEntityCreateInput,
  Prisma.PaymentEntityUpdateInput
> {
  /**
   * ATOMIC CREATE
   */
  toPrismaCreate(payment: Payment): Prisma.PaymentEntityCreateInput {
    const props = PaymentPersistenceMapper.toPersistence(payment);

    return {
      id: props.id,
      order: { connect: { id: props.orderId } },
      customer: { connect: { id: props.customerId } },
      version: 1,
      authorizedAmount: props.authorizedAmount,
      capturedAmount: props.capturedAmount,
      refundedAmount: props.refundedAmount,
      currency: props.currency,
      status: props.status,
      manualPaymentRequestedAt: props.manualPaymentRequestedAt,
      manualPaymentConfirmedAt: props.manualPaymentConfirmedAt,
      manualPaymentConfirmedByAdmin: props.manualPaymentConfirmedBy
        ? { connect: { id: props.manualPaymentConfirmedBy } }
        : undefined,
      manualPaymentRejectedAt: props.manualPaymentRejectedAt,
      manualPaymentRejectionReason: props.manualPaymentRejectionReason,
      remainingPaymentRequestedAt: props.remainingPaymentRequestedAt,
      remainingPaymentConfirmedAt: props.remainingPaymentConfirmedAt,
      remainingPaymentConfirmedByAdmin: props.remainingPaymentConfirmedBy
        ? { connect: { id: props.remainingPaymentConfirmedBy } }
        : undefined,
      remainingPaymentRejectedAt: props.remainingPaymentRejectedAt,
      remainingPaymentRejectionReason: props.remainingPaymentRejectionReason,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
      transactions: {
        create: props.transactions.map((t) => ({ ...t, paymentId: undefined })),
      },
      auditEntries: {
        create: props.auditEntries,
      },
      refunds: {
        create: props.refunds,
      },
    };
  }

  /**
   * SURGICAL DIFF STRATEGY
   */
  toPrismaUpdateWithDiff(
    payment: Payment,
    original: PaymentPersistenceProps,
    existingTransactionIds: string[],
    existingAuditIds: string[],
    existingRefundIds: string[],
  ): Prisma.PaymentEntityUpdateInput {
    const current = PaymentPersistenceMapper.toPersistence(payment);

    const scalarDiff = this.computeDiff(original, current, {
      immutableFields: ['id', 'orderId', 'customerId', 'createdAt', 'version'],
      excludeFields: ['transactions', 'auditEntries', 'refunds'],
      includeVersion: true,
    });

    const transactionDelta = this.computeArrayDelta(existingTransactionIds, current.transactions);
    const auditDelta = this.computeArrayDelta(existingAuditIds, current.auditEntries);
    const refundDelta = this.computeArrayDelta(existingRefundIds, current.refunds);

    return {
      ...(scalarDiff as any),
      transactions: {
        ...(transactionDelta.toDelete.length > 0 && {
          deleteMany: { id: { in: transactionDelta.toDelete } },
        }),
        ...(transactionDelta.toCreate.length > 0 && {
          create: transactionDelta.toCreate.map((t) => ({ ...t, paymentId: undefined })) as any,
        }),
        ...(transactionDelta.toUpdate.length > 0 && {
          update: transactionDelta.toUpdate.map((d) => ({
            where: { id: d.id },
            data: {
              ...d,
              id: undefined,
              paymentId: undefined,
            },
          })),
        }),
      },
      auditEntries: {
        ...(auditDelta.toDelete.length > 0 && {
          deleteMany: { id: { in: auditDelta.toDelete } },
        }),
        ...(auditDelta.toCreate.length > 0 && {
          create: auditDelta.toCreate as any,
        }),
        ...(auditDelta.toUpdate.length > 0 && {
          update: auditDelta.toUpdate.map((a) => ({
            where: { id: a.id },
            data: {
              ...a,
              id: undefined,
              createdAt: undefined,
            },
          })),
        }),
      },
      refunds: {
        ...(refundDelta.toDelete.length > 0 && {
          deleteMany: { id: { in: refundDelta.toDelete } },
        }),
        ...(refundDelta.toCreate.length > 0 && {
          create: refundDelta.toCreate as any,
        }),
        ...(refundDelta.toUpdate.length > 0 && {
          update: refundDelta.toUpdate.map((r) => ({
            where: { id: r.id },
            data: {
              ...r,
              id: undefined,
              paymentId: undefined,
              initiatedAt: undefined,
            },
          })),
        }),
      },
    };
  }

  /**
   * REPLACE STRATEGY
   */
  toPrismaUpdate(payment: Payment): Prisma.PaymentEntityUpdateInput {
    const props = PaymentPersistenceMapper.toPersistence(payment);

    return {
      status: props.status,
      authorizedAmount: props.authorizedAmount,
      capturedAmount: props.capturedAmount,
      refundedAmount: props.refundedAmount,
      manualPaymentRequestedAt: props.manualPaymentRequestedAt,
      manualPaymentConfirmedAt: props.manualPaymentConfirmedAt,
      manualPaymentConfirmedByAdmin: props.manualPaymentConfirmedBy
        ? { connect: { id: props.manualPaymentConfirmedBy } }
        : undefined,
      manualPaymentRejectedAt: props.manualPaymentRejectedAt,
      manualPaymentRejectionReason: props.manualPaymentRejectionReason,
      remainingPaymentRequestedAt: props.remainingPaymentRequestedAt,
      remainingPaymentConfirmedAt: props.remainingPaymentConfirmedAt,
      remainingPaymentConfirmedByAdmin: props.remainingPaymentConfirmedBy
        ? { connect: { id: props.remainingPaymentConfirmedBy } }
        : undefined,
      remainingPaymentRejectedAt: props.remainingPaymentRejectedAt,
      remainingPaymentRejectionReason: props.remainingPaymentRejectionReason,
      updatedAt: props.updatedAt,
      version: { increment: 1 },
      transactions: {
        deleteMany: {},
        create: props.transactions.map((t) => ({ ...t, paymentId: undefined })),
      },
      auditEntries: {
        deleteMany: {},
        create: props.auditEntries,
      },
      refunds: {
        deleteMany: {},
        create: props.refunds,
      },
    };
  }
}



