import { Injectable, Inject } from '@nestjs/common';
import { ICategoryReadRepository } from '../../domain/contracts/category-read.repository.interface';
import { CATEGORY_READ_REPO_TOKEN } from '../../domain/contracts/repository-tokens';

@Injectable()
export class CategoryQueryService {
  constructor(
    @Inject(CATEGORY_READ_REPO_TOKEN)
    private readonly categoryReadRepo: ICategoryReadRepository,
  ) {}

  async findById(id: string): Promise<any | null> {
    return this.categoryReadRepo.findById(id);
  }

  async findAll(): Promise<any[]> {
    return this.categoryReadRepo.findAll();
  }
}

