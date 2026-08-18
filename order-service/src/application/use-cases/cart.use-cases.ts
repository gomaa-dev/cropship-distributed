import { Injectable, Inject } from '@nestjs/common';
import { ICartRepository } from '../../domain/contracts/cart.repository.interface';
import { CART_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { OutboxService } from '../../shared/outbox/outbox.service';
import { Cart } from '../../domain/aggregates/cart.aggregate';
import { CartItem } from '../../domain/entities/cart-item.entity';
import { randomUUID } from 'crypto';

@Injectable()
export class CartUseCases {
  constructor(
    @Inject(CART_REPO_TOKEN) private readonly cartRepo: ICartRepository,
    private readonly outboxService: OutboxService,
  ) {}

  async addItem(userId: string, itemDto: any): Promise<void> {
    let cart = await this.cartRepo.findByUserId(userId);
    if (!cart) {
      cart = new Cart({ id: randomUUID(), customerId: userId, items: [], status: 'ACTIVE' });
    }

    const item = new CartItem({
      id: randomUUID(),
      productId: itemDto.productId,
      productName: itemDto.productName,
      sku: itemDto.sku,
      quantity: itemDto.quantity,
      unitPrice: itemDto.unitPrice
    });

    cart.addItem(item);
    await this.cartRepo.save(cart);

    for (const event of cart.domainEvents) {
      await this.outboxService.persistEvent(event);
    }
    cart.clearEvents();
  }

  async removeItem(userId: string, productId: string): Promise<void> {
    const cart = await this.cartRepo.findByUserId(userId);
    if (cart) {
      cart.removeItem(productId);
      await this.cartRepo.save(cart);

      for (const event of cart.domainEvents) {
        await this.outboxService.persistEvent(event);
      }
      cart.clearEvents();
    }
  }

  async clearCart(userId: string): Promise<void> {
    const cart = await this.cartRepo.findByUserId(userId);
    if (cart) {
      cart.clear();
      await this.cartRepo.save(cart);

      for (const event of cart.domainEvents) {
        await this.outboxService.persistEvent(event);
      }
      cart.clearEvents();
    }
  }
}

