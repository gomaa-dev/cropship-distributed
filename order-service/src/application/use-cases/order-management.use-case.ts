import { Injectable, Inject } from '@nestjs/common';
import { IOrderCustomerGateway } from '../contracts/order-customer.gateway.interface';
import { OrderQueryService } from '../queries/order.query-service';
import { OrderListResponseDto } from '../../application/dtos/responses/order-list.response.dto';
import { OrderStatus } from '@shared/domain/enums';
import { OrderResponseDto } from '../../application/dtos/responses/order.response.dto';
import { CancelOrderUseCase } from './cancel-order.usecase';
import { RefundRequestCustomerMismatchException } from '../../domain/exceptions/refund-request.exceptions';
import { CustomerNotFoundException } from '../../domain/exceptions/customer.exceptions';
import {
  CancellationReasonRequiredException,
  InvalidOrderStateException,
  OrderDeliveredCancellationException,
  OrderProcessingCancellationException,
  OrderShippedCancellationException,
} from '../../domain/exceptions/order.exceptions';
import { CancelOrderRequestDto } from '../../application/dtos/requests/cancel-order.request.dto';

@Injectable()
export class OrderManagementUseCase {
  constructor(
    @Inject(IOrderCustomerGateway)
    private readonly customerGateway: IOrderCustomerGateway,
    private readonly orderQueryService: OrderQueryService,
    private readonly cancelOrderUseCase: CancelOrderUseCase,
  ) {}

  async listCustomerOrders(
    userId: string,
    query: { status?: OrderStatus; page: number; limit: number },
  ): Promise<OrderListResponseDto> {
    const customerId = await this.resolveCustomerId(userId);

    return this.orderQueryService.findByCustomer({
      customerId,
      status: query.status,
      page: query.page,
      limit: query.limit,
    });
  }

  async getCustomerOrder(userId: string, orderId: string): Promise<OrderResponseDto> {
    const customerId = await this.resolveCustomerId(userId);
    const order = await this.orderQueryService.findById(orderId);

    if (order.customer.id !== customerId) {
      throw new RefundRequestCustomerMismatchException({ orderId, customerId });
    }

    return order;
  }

  async cancelCustomerOrder(
    userId: string,
    orderId: string,
    dto: CancelOrderRequestDto,
  ): Promise<OrderResponseDto> {
    const customerId = await this.resolveCustomerId(userId);
    const order = await this.orderQueryService.findById(orderId);

    if (order.customer.id !== customerId) {
      throw new RefundRequestCustomerMismatchException({ orderId, customerId });
    }

    const status = order.status;

    if (status === OrderStatus.PENDING_CONFIRMATION) {
      // Free, no questions. Reason optional.
    } else if (status === OrderStatus.PENDING_PAYMENT) {
      if (!dto.reason?.trim()) {
        throw new CancellationReasonRequiredException();
      }
    } else if (status === OrderStatus.PROCESSING) {
      if (!dto.force) {
        throw new OrderProcessingCancellationException();
      }
      if (!dto.reason?.trim()) {
        throw new CancellationReasonRequiredException();
      }
    } else if (status === OrderStatus.SHIPPED || status === OrderStatus.PARTIALLY_PAID) {
      throw new OrderShippedCancellationException();
    } else if (status === OrderStatus.COMPLETED) {
      throw new OrderDeliveredCancellationException();
    } else if (status === OrderStatus.CANCELLED) {
      throw new InvalidOrderStateException({ status });
    }

    await this.cancelOrderUseCase.execute({
      orderId,
      reason: dto.reason || 'Cancelled by customer',
      actorId: userId,
    });

    return this.orderQueryService.findById(orderId);
  }

  async resolveCustomerId(userId: string): Promise<string> {
    const customerInfo = await this.customerGateway.findByUserId(userId);
    if (!customerInfo) {
      throw new CustomerNotFoundException({ userId });
    }
    return customerInfo.customerId;
  }
}


