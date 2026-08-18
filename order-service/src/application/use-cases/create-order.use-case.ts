import { Injectable, Inject } from '@nestjs/common';
import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { ICartRepository } from '../../domain/contracts/cart.repository.interface';
import { ORDER_REPO_TOKEN, CART_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { OutboxService } from '../../shared/outbox/outbox.service';
import { Order } from '../../domain/aggregates/order.aggregate';
import { OrderItem } from '../../domain/entities/order-item.entity';
import { Money } from '../../domain/value-objects/money.vo';
import { OrderAddress } from '../../domain/value-objects/order-address.vo';
import { CartEmptyException } from '../../domain/exceptions/order.exceptions';
import { randomUUID } from 'crypto';

@Injectable()
export class CreateOrderUseCase {
  constructor(
    @Inject(ORDER_REPO_TOKEN) private readonly orderRepo: IOrderRepository,
    @Inject(CART_REPO_TOKEN) private readonly cartRepo: ICartRepository,
    private readonly outboxService: OutboxService,
  ) {}

  async execute(params: {
    userId: string;
    shippingAddress: any;
    billingAddress: any;
  }): Promise<Order> {
    const cart = await this.cartRepo.findByUserId(params.userId);
    if (!cart || cart.items.length === 0) {
      throw new CartEmptyException('Cannot create order from empty cart');
    }

    const shippingAddress = new OrderAddress({ ...params.shippingAddress });
    const billingAddress = new OrderAddress({ ...params.billingAddress });

    const items = cart.items.map(item => new OrderItem({
      id: randomUUID(),
      productId: item.productId,
      productName: item.productName,
      sku: item.sku,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      currency: item.unitPrice.currency,
    }));

    let totalAmount = items.reduce((sum, item) => sum + item.unitPrice.amount * item.quantity, 0);

    const order = new Order({
      id: randomUUID(),
      userId: params.userId,
      sellerId: cart.sellerId || 'default_seller',
      status: 'PENDING_PAYMENT',
      items,
      totalAmount: new Money({ amount: totalAmount, currency: 'USD' }),
      shippingAddress,
      billingAddress,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await this.orderRepo.save(order);

    cart.clear();
    await this.cartRepo.save(cart);

    for (const event of order.domainEvents) {
      await this.outboxService.persistEvent(event);
    }
    order.clearEvents();

    return order;
  }
}

