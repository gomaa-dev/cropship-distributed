import { Controller, Inject } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { IAdminOrderQueryService } from '../../application/queries/admin-order-query.service';
import { AdminOrderUseCase } from '../../application/use-cases/management/admin-order.use-case';
import {
  AddOrderNoteDto,
  AdminOrderListQueryDto,
  CancelOrderDto,
  ConfirmOrderDto,
  DeliverOrderDto,
  ForfeitDepositDto,
  MarkRemainingPaidDto,
  PendingOrdersQueryDto,
  ProcessOrderDto,
  RecordPaymentDto,
  RevertToPaidDto,
  ShipOrderDto,
} from '@shared/dtos/admin/admin-order.dtos';

export interface AdminOrderContextPayload {
  adminId?: string;
}

export interface AdminOrderIdPayload {
  id: string;
  adminId?: string;
}

@Controller()
export class AdminOrderGrpcController {
  constructor(
    private readonly adminOrderUseCase: AdminOrderUseCase,
    @Inject(IAdminOrderQueryService)
    private readonly orderQueryService: IAdminOrderQueryService,
  ) {}

  @GrpcMethod('AdminService', 'AdminOrderFindAll')
  async findAll(data: AdminOrderListQueryDto) {
    const { page, limit, ...filters } = data || {};
    return this.adminOrderUseCase.findAll(filters, page, limit);
  }

  @GrpcMethod('AdminService', 'AdminOrderGetPendingOrders')
  async getPendingOrders(data: PendingOrdersQueryDto) {
    return this.orderQueryService.getPendingOrders(data);
  }

  @GrpcMethod('AdminService', 'AdminOrderGetOrderDetails')
  async getOrderDetails(data: { id: string }) {
    return this.orderQueryService.getOrderDetails(data.id);
  }

  @GrpcMethod('AdminService', 'AdminOrderConfirmOrder')
  async confirmOrder(data: ConfirmOrderDto & AdminOrderContextPayload) {
    const adminId = data.adminId || 'system';
    await this.adminOrderUseCase.confirmOrder(data.orderId, adminId, data.paymentMethod, data.depositPercentage);
    return { success: true, message: 'Order confirmed' };
  }

  @GrpcMethod('AdminService', 'AdminOrderGeneratePaymentLink')
  async generatePaymentLink(_data: Record<string, never>) {
    return { success: false, message: 'Paymob link generation is disabled. Use manual payment flow.' };
  }

  @GrpcMethod('AdminService', 'AdminOrderProcessOrder')
  async processOrder(data: ProcessOrderDto & AdminOrderContextPayload) {
    const adminId = data.adminId || 'system';
    await this.adminOrderUseCase.processOrder(data.orderId, adminId);
    return { success: true, message: 'Order is being processed' };
  }

  @GrpcMethod('AdminService', 'AdminOrderCancelOrder')
  async cancelOrder(data: CancelOrderDto & AdminOrderContextPayload) {
    const adminId = data.adminId || 'system';
    await this.adminOrderUseCase.cancelOrder(data.orderId, data.reason, adminId);
    return { success: true, message: 'Order cancelled' };
  }

  @GrpcMethod('AdminService', 'AdminOrderCancelOrderWithRefund')
  async cancelOrderWithRefund(data: CancelOrderDto & AdminOrderContextPayload) {
    const adminId = data.adminId || 'system';
    await this.adminOrderUseCase.cancelOrderWithRefund(data.orderId, data.reason, adminId);
    return { success: true, message: 'Order cancelled and refund initiated' };
  }

  @GrpcMethod('AdminService', 'AdminOrderRecordPayment')
  async recordPayment(data: RecordPaymentDto & AdminOrderContextPayload) {
    const adminId = data.adminId || 'system';
    await this.adminOrderUseCase.markPaymentReceived({
      ...data,
      actorId: adminId,
    });
    return { success: true, message: 'Payment recorded successfully' };
  }

  @GrpcMethod('AdminService', 'AdminOrderRevertToPaid')
  async revertToPaid(data: RevertToPaidDto & AdminOrderContextPayload) {
    const adminId = data.adminId || 'system';
    await this.adminOrderUseCase.revertToPaid(data.orderId, adminId);
    return { success: true, message: 'Order reverted to paid status' };
  }

  @GrpcMethod('AdminService', 'AdminOrderMarkPaid')
  async markPaid(data: MarkRemainingPaidDto & AdminOrderContextPayload) {
    const adminId = data.adminId || 'system';
    await this.adminOrderUseCase.markRemainingReceived(data.orderId, adminId);
    return { success: true, message: 'Order marked as paid' };
  }

  @GrpcMethod('AdminService', 'AdminOrderForfeitDeposit')
  async forfeitDeposit(data: ForfeitDepositDto & AdminOrderContextPayload) {
    const adminId = data.adminId || 'system';
    await this.adminOrderUseCase.forfeitDeposit(data.orderId, adminId);
    return { success: true, message: 'Deposit forfeited' };
  }

  @GrpcMethod('AdminService', 'AdminOrderShipOrder')
  async shipOrder(data: ShipOrderDto & AdminOrderContextPayload) {
    const adminId = data.adminId || 'system';
    await this.adminOrderUseCase.shipOrder({
      ...data,
      estimatedDelivery: data.estimatedDelivery ? new Date(data.estimatedDelivery) : null,
      actorId: adminId,
    });
    return { success: true, message: 'Order shipped' };
  }

  @GrpcMethod('AdminService', 'AdminOrderDeliverOrder')
  async deliverOrder(data: DeliverOrderDto & AdminOrderContextPayload) {
    const adminId = data.adminId || 'system';
    await this.adminOrderUseCase.deliverOrder(data.orderId, adminId);
    return { success: true, message: 'Order delivered' };
  }

  @GrpcMethod('AdminService', 'AdminOrderAddNote')
  async addNote(data: AddOrderNoteDto & AdminOrderIdPayload): Promise<void> {
    const adminId = data.adminId || 'system';
    await this.adminOrderUseCase.addOrderNote(data.id, data.note, adminId);
  }
}
