import { Controller, Inject } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { ApproveRefundDto, RejectRefundDto } from '@shared/dtos/admin/admin-refund.dtos';
import { IAdminRefundQueryService } from '../../application/queries/admin-refund-query.service';
import { IAdminPaymentQueryService } from '../../application/queries/admin-payment-query.service';
import { AdminOrderUseCase } from '../../application/use-cases/management/admin-order.use-case';

export interface AdminRefundPaginationPayload {
  page?: number;
  limit?: number;
}

export interface EmptyPayload {}

@Controller()
export class AdminRefundGrpcController {
  constructor(
    private readonly adminOrderUseCase: AdminOrderUseCase,
    @Inject(IAdminRefundQueryService)
    private readonly refundQueryService: IAdminRefundQueryService,
    @Inject(IAdminPaymentQueryService)
    private readonly paymentQueryService: IAdminPaymentQueryService,
  ) {}

  @GrpcMethod('AdminService', 'AdminRefundGetPayments')
  async getPayments(data: AdminRefundPaginationPayload) {
    return this.paymentQueryService.getPayments({ page: data?.page, limit: data?.limit });
  }

  @GrpcMethod('AdminService', 'AdminRefundGetFinancialStats')
  async getFinancialStats(_data: EmptyPayload) {
    return this.paymentQueryService.getFinancialStats();
  }

  @GrpcMethod('AdminService', 'AdminRefundGetPendingRefunds')
  async getPendingRefunds(data: AdminRefundPaginationPayload) {
    return this.refundQueryService.getPendingRefunds({ page: data?.page, limit: data?.limit });
  }

  @GrpcMethod('AdminService', 'AdminRefundGetRefundDetails')
  async getRefundDetails(data: { id: string }) {
    return this.refundQueryService.getRefundDetails(data.id);
  }

  @GrpcMethod('AdminService', 'AdminRefundApproveRefund')
  async approveRefund(data: ApproveRefundDto & { adminId?: string }) {
    const adminId = data.adminId || 'system';
    await this.adminOrderUseCase.approveRefund({
      refundRequestId: data.refundRequestId,
      adminId,
      notes: data.notes,
      restockingFee: data.restockingFee ? BigInt(data.restockingFee) : undefined,
    });

    return { success: true, message: 'Refund approved and processing' };
  }

  @GrpcMethod('AdminService', 'AdminRefundRejectRefund')
  async rejectRefund(data: RejectRefundDto & { adminId?: string }) {
    const adminId = data.adminId || 'system';
    await this.adminOrderUseCase.rejectRefund({
      refundRequestId: data.refundRequestId,
      adminId,
      reason: data.reason,
      notes: data.notes,
    });

    return { success: true, message: 'Refund rejected' };
  }
}
