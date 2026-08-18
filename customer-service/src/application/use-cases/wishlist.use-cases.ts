import { Injectable, Inject } from '@nestjs/common';
import { ICustomerRepository } from '../../domain/contracts/customer.repository.interface';
import { CustomerNotFoundException } from '../../domain/exceptions/customer.exceptions';
import { WishlistItem } from '../../domain/entities/wishlist-item.entity';
import { randomUUID } from 'crypto';

@Injectable()
export class AddToWishlistUseCase {
  constructor(@Inject('ICustomerRepository') private readonly customerRepo: ICustomerRepository) {}
  async execute(dto: any): Promise<void> {
    const customer = await this.customerRepo.findById(dto.customerId);
    if (!customer) throw new CustomerNotFoundException(dto.customerId);
    customer.wishlistItems.push(new WishlistItem({
      id: dto.id || randomUUID(),
      customerId: dto.customerId,
      productId: dto.productId,
      addedAt: new Date()
    }));
    await this.customerRepo.save(customer);
  }
}

@Injectable()
export class RemoveFromWishlistUseCase {
  constructor(@Inject('ICustomerRepository') private readonly customerRepo: ICustomerRepository) {}
  async execute(dto: { customerId: string; productId: string }): Promise<void> {
    const customer = await this.customerRepo.findById(dto.customerId);
    if (!customer) throw new CustomerNotFoundException(dto.customerId);
    customer.wishlistItems = customer.wishlistItems.filter(item => item.productId !== dto.productId);
    await this.customerRepo.save(customer);
  }
}

@Injectable()
export class WishlistQueryService {
  constructor(@Inject('ICustomerRepository') private readonly customerRepo: ICustomerRepository) {}
  async getWishlist(customerId: string): Promise<any> {
    const customer = await this.customerRepo.findById(customerId);
    if (!customer) throw new CustomerNotFoundException(customerId);
    return { wishlistItems: customer.wishlistItems };
  }
}

