import { Injectable, Inject } from '@nestjs/common';
import type { ICartReadRepository } from '../../domain/contracts/cart-read.repository.interface';
import { CART_READ_REPO_TOKEN } from '../../domain/contracts/repository-tokens';

@Injectable()
export class CartQueryService {
  constructor(
    @Inject(CART_READ_REPO_TOKEN)
    private readonly cartReadRepo: ICartReadRepository,
  ) {}

  async findByCustomerId(customerId: string): Promise<any | null> {
    return this.cartReadRepo.findByCustomerId(customerId);
  }
}

