import { Inject, Injectable } from '@nestjs/common';
import { PaymentMethod } from '../../../domain/enums/prisma-enums';
import { IAdminOrderGateway } from '../../contracts/admin-order.gateway.interface';

@Injectable()
export class AdminOrderUseCase {
  constructor(
    @Inject(IAdminOrderGateway)
    private readonly orderGateway: IAdminOrderGateway,
  ) {}

  async findAll(filters: any, page?: number, limit?: number): Promise<any> {
    return this.orderGateway.findAll(filters, page, limit);
  }

  async confirmOrder(orderId: string, actorId: string, paymentMethod?: PaymentMethod, depositPercentage?: number): Promise<void> {
    await this.orderGateway.confirmOrder(orderId, actorId, paymentMethod, depositPercentage);
  }

  async generatePaymentLink(orderId: string, actorId: string | null): Promise<{
    url: string;
    expiresAt: Date;
    attemptsUsed: number;
    attemptsRemaining: number;
  }> {
    return this.orderGateway.generatePaymentLink(orderId, actorId);
  }

  async processOrder(orderId: string, actorId: string): Promise<void> {
    await this.orderGateway.processOrder(orderId, actorId);
  }

  async cancelOrder(orderId: string, reason: string, actorId: string): Promise<void> {
    await this.orderGateway.cancelOrder(orderId, reason, actorId);
  }

  async cancelOrderWithRefund(orderId: string, reason: string, actorId: string): Promise<void> {
    await this.orderGateway.cancelOrderWithRefund(orderId, reason, actorId);
  }

  async shipOrder(data: {
    orderId: string;
    driverId: string;
    driverPhone: string;
    estimatedDelivery: Date | null;
    actorId: string;
  }): Promise<void> {
    await this.orderGateway.shipOrder(data);
  }

  async deliverOrder(orderId: string, actorId: string): Promise<void> {
    await this.orderGateway.deliverOrder(orderId, actorId);
  }

  async markRemainingReceived(orderId: string, actorId: string): Promise<void> {
    await this.orderGateway.markRemainingPaymentReceived(orderId, actorId);
  }

  async markPaymentReceived(data: {
    orderId: string;
    amount?: number;
    method?: PaymentMethod;
    actorId: string;
  }): Promise<void> {
    await this.orderGateway.markPaymentReceived(data);
  }

  async revertToPaid(orderId: string, actorId: string): Promise<void> {
    await this.orderGateway.revertToPaid(orderId, actorId);
  }

  async forfeitDeposit(orderId: string, actorId: string): Promise<void> {
    await this.orderGateway.forfeitDeposit(orderId, actorId);
  }

  async addOrderNote(orderId: string, note: string, actorId: string): Promise<void> {
    await this.orderGateway.addOrderNote(orderId, note, actorId);
  }

  async approveRefund(data: {
    refundRequestId: string;
    adminId: string;
    notes?: string;
    restockingFee?: bigint;
  }): Promise<void> {
    await this.orderGateway.approveRefundRequest(data);
  }

  async rejectRefund(data: {
    refundRequestId: string;
    adminId: string;
    reason: string;
    notes?: string;
  }): Promise<void> {
    await this.orderGateway.rejectRefundRequest(data);
  }
}


