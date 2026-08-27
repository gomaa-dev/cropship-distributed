import { Controller, Logger } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { OrderQueryService } from '../../application/queries/order.query-service';
import { CreateOrderUseCase } from '../../application/use-cases/create-order.usecase';
import { OrderManagementUseCase } from '../../application/use-cases/order-management.use-case';
import { ReorderItemsUseCase } from '../../application/use-cases/reorder-items.usecase';
import { CreateOrderRequestDto } from '@shared/dtos/order/requests/create-order.request.dto';
import { CancelOrderRequestDto } from '@shared/dtos/order/requests/cancel-order.request.dto';
import { OrderListResponseDto } from '@shared/dtos/order/responses/order-list.response.dto';
import { OrderResponseDto } from '@shared/dtos/order/responses/order.response.dto';
import { ReorderResponseDto } from '@shared/dtos/order/responses/reorder.response.dto';

export interface ListOrdersPayload {
  userId: string;
  status?: any;
  page?: number;
  limit?: number;
}

export interface OrderFindByIdPayload {
  userId: string;
  id: string;
}

export interface ReorderPayload {
  userId: string;
  id: string;
}

@Controller()
export class OrderGrpcController {
  private readonly logger = new Logger(OrderGrpcController.name);

  constructor(
    private readonly createOrderUseCase: CreateOrderUseCase,
    private readonly orderQueryService: OrderQueryService,
    private readonly orderManagementUseCase: OrderManagementUseCase,
    private readonly reorderItemsUseCase: ReorderItemsUseCase,
  ) {}

  @GrpcMethod('OrderService', 'ListOrders')
  async listOrders(data: ListOrdersPayload): Promise<OrderListResponseDto> {
    return this.orderManagementUseCase.listCustomerOrders(data.userId, {
      status: data.status,
      page: data.page ?? 1,
      limit: data.limit ?? 10,
    });
  }

  @GrpcMethod('OrderService', 'OrderFindById')
  async findById(data: OrderFindByIdPayload): Promise<OrderResponseDto> {
    return this.orderManagementUseCase.getCustomerOrder(data.userId, data.id);
  }

  @GrpcMethod('OrderService', 'OrderCreate')
  async create(data: CreateOrderRequestDto & { userId: string; idempotencyKey?: string }): Promise<OrderResponseDto> {
    const customerId = await this.orderManagementUseCase.resolveCustomerId(data.userId);
    const command = {
      cartId: data.cartId,
      customerId,
      userId: data.userId,
      shippingAddressId: data.shippingAddressId,
      deliveryOption: data.deliveryOption
        ? {
            slotId: data.deliveryOption.slotId ?? null,
            type: data.deliveryOption.type,
          }
        : ({} as any),
      conflictResolution: data.conflictResolution,
      promoCodeId: data.promoCodeId ?? null,
      idempotencyKey: data.idempotencyKey || '',
      notes: data.notes ?? null,
      depositPaymentMethod: (data.depositPaymentMethod as any) ?? null,
      paymentMethod: data.paymentMethod ?? null,
      depositPercentage: data.depositPercentage ?? null,
    };
    return await this.createOrderUseCase.execute(command);
  }

  @GrpcMethod('OrderService', 'OrderCancel')
  async cancel(data: CancelOrderRequestDto & { userId: string; id: string }): Promise<OrderResponseDto> {
    return this.orderManagementUseCase.cancelCustomerOrder(data.userId, data.id, {
      reason: data.reason,
    });
  }

  @GrpcMethod('OrderService', 'Reorder')
  async reorder(data: ReorderPayload): Promise<ReorderResponseDto> {
    const customerId = await this.orderManagementUseCase.resolveCustomerId(data.userId);
    return await this.reorderItemsUseCase.execute({
      orderId: data.id,
      customerId,
    });
  }
}
