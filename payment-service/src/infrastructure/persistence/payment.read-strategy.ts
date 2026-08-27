import { Prisma } from '@prisma/client';

export class PaymentReadStrategy {
  static get detailSelect(): Prisma.PaymentEntitySelect {
    return {
      id: true,
      orderId: true,
      customerId: true,
      status: true,
      authorizedAmount: true,
      capturedAmount: true,
      refundedAmount: true,
      currency: true,
      createdAt: true,
      updatedAt: true,
      transactions: true,
      auditEntries: {
        orderBy: { createdAt: 'desc' },
      },
      refunds: {
        orderBy: { initiatedAt: 'desc' },
      },
    };
  }

  static get listSelect(): Prisma.PaymentEntitySelect {
    return {
      id: true,
      orderId: true,
      status: true,
      authorizedAmount: true,
      currency: true,
      createdAt: true,
    };
  }
}
