import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { SubmitRefundRequestUseCase } from '../../application/use-cases/submit-refund-request.use-case';
import { ApproveRefundRequestUseCase } from '../../application/use-cases/approve-refund-request.use-case';
import { RejectRefundRequestUseCase } from '../../application/use-cases/reject-refund-request.use-case';
import { RetryRefundUseCase } from '../../application/use-cases/retry-refund.use-case';
import { RefundQueryService } from '../../application/queries/refund-query.service';
import { SubmitRefundRequestDto } from '@shared/dtos/order/requests/submit-refund-request.dto';
import { ApproveRefundRequestDto } from '@shared/dtos/order/requests/approve-refund-request.dto';
import { RejectRefundRequestDto } from '@shared/dtos/order/requests/reject-refund-request.dto';
import { RefundRequestResponseDto } from '@shared/dtos/order/responses/refund-request-response.dto';
import { RefundHistoryResponseDto } from '@shared/dtos/order/responses/refund-history-response.dto';
import { RefundRequestAdminDetailDto } from '@shared/dtos/order/responses/refund-request-admin-detail.dto';

export interface RefundOrderPayload {
  orderId: string;
}

export interface RefundGetOrderPayload {
  refundId: string;
}

export interface RefundListAllPayload {
  status?: string;
  orderId?: string;
  customerId?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface RefundIdPayload {
  id: string;
  adminId?: string;
}

/**
 * Refund Request gRPC Controller
 * Internal handler — receives pre-validated, trusted payloads from the API Gateway.
 */
@Controller()
export class RefundRequestGrpcController {
  constructor(
    private readonly submitRefundRequestUseCase: SubmitRefundRequestUseCase,
    private readonly approveRefundRequestUseCase: ApproveRefundRequestUseCase,
    private readonly rejectRefundRequestUseCase: RejectRefundRequestUseCase,
    private readonly retryRefundUseCase: RetryRefundUseCase,
    private readonly refundQueryService: RefundQueryService,
  ) {}

  @GrpcMethod('OrderService', 'SubmitRefundRequest')
  async submitRefundRequest(data: SubmitRefundRequestDto & { orderId: string; customerId: string }): Promise<RefundRequestResponseDto> {
    const refundRequest = await this.submitRefundRequestUseCase.execute({
      orderId: data.orderId,
      customerId: data.customerId,
      reasonCategory: data.reasonCategory,
      reasonDetails: data.reasonDetails,
      requestedAmount: data.requestedAmount,
    } as any);

    const props = refundRequest.toObject();
    return {
      id: props.id.value,
      orderId: props.orderId,
      amount: Number(props.amount.cents),
      amountFormatted: props.amount.toString(),
      status: props.status,
      reasonCategory: props.reasonCategory,
      reasonDetails: props.reasonDetails,
      createdAt: props.createdAt.toISOString(),
      processedAt: props.processedAt?.toISOString(),
    };
  }

  @GrpcMethod('OrderService', 'RefundRequestListRefundsForOrder')
  async listForOrder(data: RefundOrderPayload): Promise<RefundHistoryResponseDto> {
    return this.refundQueryService.findByOrderId(data.orderId);
  }

  @GrpcMethod('OrderService', 'RefundRequestGetRefundForOrder')
  async getForOrder(data: RefundGetOrderPayload): Promise<RefundRequestResponseDto> {
    const r = await this.refundQueryService.getById(data.refundId);
    return {
      id: r.id,
      orderId: r.orderId,
      amount: r.amount,
      amountFormatted: r.amountFormatted,
      status: r.status,
      reasonCategory: r.reasonCategory,
      reasonDetails: r.reasonDetails,
      createdAt: r.createdAt,
      processedAt: r.processedAt,
    };
  }

  @GrpcMethod('OrderService', 'RefundRequestListAllRefunds')
  async listAll(data: RefundListAllPayload) {
    return this.refundQueryService.findAllPaginated({
      status: data.status,
      orderId: data.orderId,
      customerId: data.customerId,
      page: data.page,
      limit: data.limit,
      sortBy: data.sortBy,
      sortOrder: data.sortOrder,
    });
  }

  @GrpcMethod('OrderService', 'RefundRequestGetRefundById')
  async getById(data: { id: string }): Promise<RefundRequestAdminDetailDto> {
    return this.refundQueryService.getById(data.id);
  }

  @GrpcMethod('OrderService', 'RefundRequestApproveRefund')
  async approve(data: ApproveRefundRequestDto & RefundIdPayload) {
    await this.approveRefundRequestUseCase.execute({
      refundRequestId: data.id,
      adminId: data.adminId || 'system',
      note: data.note,
    } as any);
    return { message: 'Refund request approved' };
  }

  @GrpcMethod('OrderService', 'RefundRequestRejectRefund')
  async reject(data: RejectRefundRequestDto & RefundIdPayload) {
    await this.rejectRefundRequestUseCase.execute({
      refundRequestId: data.id,
      adminId: data.adminId || 'system',
      reason: data.reason,
    } as any);
    return { message: 'Refund request rejected' };
  }

  @GrpcMethod('OrderService', 'RefundRequestRetryRefund')
  async retry(data: RefundIdPayload) {
    await this.retryRefundUseCase.execute(data.id, data.adminId || 'system');
    return { message: 'Refund requeued for processing' };
  }
}