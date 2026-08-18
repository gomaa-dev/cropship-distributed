import { PaymentMethod } from '../../domain/enums/prisma-enums';

export abstract class IAdminOrderGateway {
  abstract confirmOrder(orderId: string, actorId: string, paymentMethod?: PaymentMethod, depositPercentage?: number): Promise<void>;
  abstract generatePaymentLink(orderId: string, actorId: string | null): Promise<{
    url: string;
    expiresAt: Date;
    attemptsUsed: number;
    attemptsRemaining: number;
  }>;
  abstract processOrder(orderId: string, actorId: string): Promise<void>;
  abstract cancelOrder(orderId: string, reason: string, actorId: string): Promise<void>;
  abstract cancelOrderWithRefund(orderId: string, reason: string, actorId: string): Promise<void>;
  abstract shipOrder(data: {
    orderId: string;
    driverId: string;
    driverPhone: string;
    estimatedDelivery: Date | null;
    actorId: string;
  }): Promise<void>;
  abstract deliverOrder(orderId: string, actorId: string): Promise<void>;
  abstract markRemainingPaymentReceived(orderId: string, actorId: string): Promise<void>;
  abstract markPaymentReceived(data: {
    orderId: string;
    amount?: number;
    method?: PaymentMethod;
    actorId: string;
  }): Promise<void>;
  abstract revertToPaid(orderId: string, actorId: string): Promise<void>;
  abstract forfeitDeposit(orderId: string, actorId: string): Promise<void>;
  abstract addOrderNote(orderId: string, note: string, actorId: string): Promise<void>;
  
  abstract findAll(filters: any, page?: number, limit?: number): Promise<any>;

  abstract approveRefundRequest(data: {
    refundRequestId: string;
    adminId: string;
    notes?: string;
    restockingFee?: bigint;
  }): Promise<void>;
  abstract rejectRefundRequest(data: {
    refundRequestId: string;
    adminId: string;
    reason: string;
    notes?: string;
  }): Promise<void>;
  abstract retryRefund(refundRequestId: string, adminId: string): Promise<void>;
}

