import { Injectable, Inject } from '@nestjs/common';
import { ICartRepository } from '../../domain/contracts/cart.repository.interface';
import { CART_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { OutboxService } from '@shared/infra/outbox/outbox.service';
import { Cart } from '../../domain/aggregates/cart.aggregate';
import { CustomerId } from '@shared/domain/value-object/customer-id.vo';
import { ProductId } from '@shared/domain/value-object/product-id.vo';
import { Money } from '@shared/domain/value-object/money.vo';
import { Quantity } from '../../domain/value-objects/quantity.vo';

@Injectable()
export class CartUseCases {
  constructor(
    @Inject(CART_REPO_TOKEN) private readonly cartRepo: ICartRepository,
    private readonly outboxService: OutboxService,
  ) {}

  async addItem(userId: string, itemDto: any): Promise<void> {
    const customerId = CustomerId.fromString(userId);
    let cart = await this.cartRepo.findActiveByCustomerId(customerId);
    if (!cart) {
      cart = Cart.create(customerId);
    }

    cart.addItem({
      productId: ProductId.fromString(itemDto.productId),
      productNameEn: itemDto.productName || 'Unknown',
      productNameAr: itemDto.productName || 'Unknown',
      unit: itemDto.unit || 'pcs',
      priceUnit: 1,
      quantity: Quantity.create(itemDto.quantity || 1),
      unitPrice: Money.fromCents(itemDto.unitPrice || 0, 'EGP'),
    });
    
    await this.cartRepo.save(cart);

    for (const event of cart.pullEvents()) {
      await this.outboxService.persistEvent(event);
    }
  }

  async removeItem(userId: string, productId: string): Promise<void> {
    const cart = await this.cartRepo.findActiveByCustomerId(CustomerId.fromString(userId));
    if (cart) {
      const item = cart.items.find(i => i.getProductId().value === productId); if(item) cart.removeItem(item.getId());
      await this.cartRepo.save(cart);

      for (const event of cart.pullEvents()) {
        await this.outboxService.persistEvent(event);
      }
    }
  }

  async clearCart(userId: string): Promise<void> {
    const cart = await this.cartRepo.findActiveByCustomerId(CustomerId.fromString(userId));
    if (cart) {
      cart.clearItems();
      await this.cartRepo.save(cart);

      for (const event of cart.pullEvents()) {
        await this.outboxService.persistEvent(event);
      }
    }
  }
}
