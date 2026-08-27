import { Injectable, Inject } from '@nestjs/common';
import type { IOrderReadRepository } from '../../domain/contracts/order-read.repository.interface';
import { ORDER_READ_REPO_TOKEN } from '../../domain/contracts/repository-tokens';

@Injectable()
export class OrderQueryService {
  constructor(
    @Inject(ORDER_READ_REPO_TOKEN)
    private readonly orderReadRepo: IOrderReadRepository,
  ) {}

  async findById(id: string): Promise<any | null> {
    return this.orderReadRepo.findById(id);
  }

  async findByCustomerId(customerId: string): Promise<any[]> {
    return this.orderReadRepo.findByCustomerId(customerId);
  }
}

