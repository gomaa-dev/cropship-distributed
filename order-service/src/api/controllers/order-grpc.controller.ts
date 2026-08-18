import { Controller, Inject } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { CreateOrderUseCase } from '../../application/use-cases/create-order.use-case';
import { CancelOrderUseCase } from '../../application/use-cases/cancel-order.use-case';
import { OrderLifecycleUseCases } from '../../application/use-cases/order-lifecycle.use-cases';
import { AddOrderNoteUseCase, MarkPaymentReceivedUseCase, SubmitRefundRequestUseCase, ApproveRefundRequestUseCase, RejectRefundRequestUseCase } from '../../application/use-cases/order-misc.use-cases';
import { CartUseCases } from '../../application/use-cases/cart.use-cases';
import { OrderQueryService } from '../../application/queries/order-query.service';
import { CartQueryService } from '../../application/queries/cart-query.service';
import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { ICartRepository } from '../../domain/contracts/cart.repository.interface';

@Controller()
export class OrderGrpcController {
  constructor(
    @Inject('ORDER_REPOSITORY') private readonly orderRepo: IOrderRepository,
    @Inject('CART_REPOSITORY') private readonly cartRepo: ICartRepository,
    private readonly createOrderUseCase: CreateOrderUseCase,
    private readonly cancelOrderUseCase: CancelOrderUseCase,
    private readonly orderLifecycleUseCases: OrderLifecycleUseCases,
    private readonly addOrderNoteUseCase: AddOrderNoteUseCase,
    private readonly markPaymentReceivedUseCase: MarkPaymentReceivedUseCase,
    private readonly submitRefundRequestUseCase: SubmitRefundRequestUseCase,
    private readonly approveRefundRequestUseCase: ApproveRefundRequestUseCase,
    private readonly rejectRefundRequestUseCase: RejectRefundRequestUseCase,
    private readonly cartUseCases: CartUseCases,
    private readonly orderQueryService: OrderQueryService,
    private readonly cartQueryService: CartQueryService,
  ) {}

  @GrpcMethod('OrderService', 'CreateOrder')
  async createOrder(data: any) {
    const address = typeof data.shipping_address_json === 'string'
      ? JSON.parse(data.shipping_address_json)
      : data.shipping_address_json || { street: '123 St', city: 'Cairo', zipCode: '12345', country: 'EG' };

    const order = await this.createOrderUseCase.execute({
      userId: data.customer_id,
      shippingAddress: address,
      billingAddress: address,
    });

    return this.mapOrderToResponse(order);
  }

  @GrpcMethod('OrderService', 'FindOrderById')
  async findOrderById(data: any) {
    const order = await this.orderRepo.findById(data.order_id);
    if (!order) throw new Error('Order not found');
    return this.mapOrderToResponse(order);
  }

  @GrpcMethod('OrderService', 'ConfirmOrder')
  async confirmOrder(data: any) {
    const order = await this.orderRepo.findById(data.order_id);
    if (!order) throw new Error('Order not found');
    order.confirm();
    await this.orderRepo.save(order);
    return this.mapOrderToResponse(order);
  }

  @GrpcMethod('OrderService', 'ProcessOrder')
  async processOrder(data: any) {
    const order = await this.orderRepo.findById(data.order_id);
    if (!order) throw new Error('Order not found');
    order.process();
    await this.orderRepo.save(order);
    return this.mapOrderToResponse(order);
  }

  @GrpcMethod('OrderService', 'ShipOrder')
  async shipOrder(data: any) {
    await this.orderLifecycleUseCases.markAsShipped(data.order_id, data.tracking_number || '');
    const order = await this.orderRepo.findById(data.order_id);
    return this.mapOrderToResponse(order);
  }

  @GrpcMethod('OrderService', 'DeliverOrder')
  async deliverOrder(data: any) {
    await this.orderLifecycleUseCases.markAsDelivered(data.order_id);
    const order = await this.orderRepo.findById(data.order_id);
    return this.mapOrderToResponse(order);
  }

  @GrpcMethod('OrderService', 'CancelOrder')
  async cancelOrder(data: any) {
    await this.cancelOrderUseCase.execute(data.order_id, data.reason || '');
    const order = await this.orderRepo.findById(data.order_id);
    return this.mapOrderToResponse(order);
  }

  @GrpcMethod('OrderService', 'MarkPaymentReceived')
  async markPaymentReceived(data: any) {
    await this.markPaymentReceivedUseCase.execute(data.order_id, data.payment_id, 'ONLINE');
    const order = await this.orderRepo.findById(data.order_id);
    return this.mapOrderToResponse(order);
  }

  @GrpcMethod('OrderService', 'AddOrderNote')
  async addOrderNote(data: any) {
    await this.addOrderNoteUseCase.execute(data.order_id, data.content);
    return {};
  }

  @GrpcMethod('OrderService', 'SubmitRefundRequest')
  async submitRefundRequest(data: any) {
    await this.submitRefundRequestUseCase.execute(data.order_id, Number(data.amount_cents), data.reason);
    return {
      id: 'refund-id',
      order_id: data.order_id,
      status: 'PENDING',
      amount_cents: data.amount_cents,
    };
  }

  @GrpcMethod('OrderService', 'ApproveRefundRequest')
  async approveRefundRequest(data: any) {
    await this.approveRefundRequestUseCase.execute(data.refund_id);
    return {
      id: data.refund_id,
      status: 'APPROVED',
    };
  }

  @GrpcMethod('OrderService', 'RejectRefundRequest')
  async rejectRefundRequest(data: any) {
    await this.rejectRefundRequestUseCase.execute(data.refund_id, data.admin_notes || '');
    return {
      id: data.refund_id,
      status: 'REJECTED',
    };
  }

  // Cart operations
  @GrpcMethod('OrderService', 'CreateCart')
  async createCart(data: any) {
    const cart = await this.cartRepo.findByUserId(data.customer_id);
    return this.mapCartToResponse(cart);
  }

  @GrpcMethod('OrderService', 'AddCartItem')
  async addCartItem(data: any) {
    await this.cartUseCases.addItem(data.cart_id, {
      productId: data.product_id,
      quantity: data.quantity,
    });
    const cart = await this.cartRepo.findById(data.cart_id);
    return this.mapCartToResponse(cart);
  }

  @GrpcMethod('OrderService', 'UpdateCartItemQuantity')
  async updateCartItemQuantity(data: any) {
    await this.prismaUpdateCartItem(data.cart_id, data.item_id, data.quantity);
    const cart = await this.cartRepo.findById(data.cart_id);
    return this.mapCartToResponse(cart);
  }

  @GrpcMethod('OrderService', 'RemoveCartItem')
  async removeCartItem(data: any) {
    await this.prismaRemoveCartItem(data.cart_id, data.item_id);
    const cart = await this.cartRepo.findById(data.cart_id);
    return this.mapCartToResponse(cart);
  }

  @GrpcMethod('OrderService', 'ClearCart')
  async clearCart(data: any) {
    await this.cartUseCases.clearCart(data.cart_id);
    return {};
  }

  @GrpcMethod('OrderService', 'GetCart')
  async getCart(data: any) {
    const cart = await this.cartRepo.findById(data.cart_id);
    return this.mapCartToResponse(cart);
  }

  private mapOrderToResponse(order: any) {
    return {
      id: order.id,
      order_number: 'ORD-' + order.id.slice(0, 8).toUpperCase(),
      customer_id: order.customerId,
      status: order.status,
      total_amount_cents: Number(order.totalAmount.amount),
      currency: order.totalAmount.currency,
      items: order.items.map((i: any) => ({
        id: i.id,
        product_id: i.productId,
        product_title: i.productName || 'Product',
        quantity: i.quantity,
        unit_price_cents: Number(i.unitPrice.amount),
        total_price_cents: Number(i.unitPrice.amount * i.quantity),
      })),
      created_at: order.createdAt.toISOString(),
    };
  }

  private mapCartToResponse(cart: any) {
    if (!cart) return { id: '', customer_id: '', status: '', items: [] };
    return {
      id: cart.id,
      customer_id: cart.customerId,
      status: cart.status,
      items: cart.items.map((i: any) => ({
        id: i.id,
        product_id: i.productId,
        product_title: i.productName || 'Product',
        quantity: i.quantity,
        unit_price_cents: Number(i.unitPrice.amount),
      })),
    };
  }

  private async prismaUpdateCartItem(cartId: string, itemId: string, quantity: number) {
    // Helper direct db update
    const cart = await this.cartRepo.findById(cartId);
    if (cart) {
      const item = cart.items.find(i => i.id === itemId);
      if (item) {
        cart.updateItemQuantity(item.productId, quantity);
        await this.cartRepo.save(cart);
      }
    }
  }

  private async prismaRemoveCartItem(cartId: string, itemId: string) {
    // Helper direct db remove
    const cart = await this.cartRepo.findById(cartId);
    if (cart) {
      const item = cart.items.find(i => i.id === itemId);
      if (item) {
        cart.removeItem(item.productId);
        await this.cartRepo.save(cart);
      }
    }
  }
}

