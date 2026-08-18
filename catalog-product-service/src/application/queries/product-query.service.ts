import { Injectable, Inject } from '@nestjs/common';
import { IProductReadRepository, ProductQueryFilters } from '../../domain/contracts/product-read.repository.interface';
import { PRODUCT_READ_REPO_TOKEN } from '../../domain/contracts/repository-tokens';

@Injectable()
export class ProductQueryService {
  constructor(
    @Inject(PRODUCT_READ_REPO_TOKEN)
    private readonly productReadRepo: IProductReadRepository,
  ) {}

  async findById(id: string): Promise<any | null> {
    return this.productReadRepo.findById(id);
  }

  async findAll(params: ProductQueryFilters = {}): Promise<any[]> {
    return this.productReadRepo.findAll(params);
  }
}

