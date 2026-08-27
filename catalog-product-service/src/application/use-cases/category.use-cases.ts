import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { ICategoryRepository } from '../../domain/contracts/category.repository.interface';
import { CATEGORY_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { OutboxService } from '@shared/infra/outbox/outbox.service';
import { Category } from '../../domain/aggregates/category.aggregate';

@Injectable()
export class CreateCategoryUseCase {
  constructor(
    @Inject(CATEGORY_REPO_TOKEN) private readonly categoryRepo: ICategoryRepository,
    private readonly outboxService: OutboxService,
  ) {}

  async execute(name: string, description: string, parentId?: string): Promise<Category> {
    if (parentId) {
      const parent = await this.categoryRepo.findById(parentId);
      if (!parent) throw new NotFoundException('Parent category not found');
    }
    const category = Category.create(name, description, parentId);
    await this.categoryRepo.save(category);
    for (const event of category.pullEvents()) {
      await this.outboxService.saveEvent(
        null, 'Category', category.id, event.constructor.name, 'catalog-product-service', event
      );
    }
    return category;
  }
}

@Injectable()
export class UpdateCategoryUseCase {
  constructor(
    @Inject(CATEGORY_REPO_TOKEN) private readonly categoryRepo: ICategoryRepository,
    private readonly outboxService: OutboxService,
  ) {}

  async execute(id: string, name: string, description: string, parentId?: string): Promise<Category> {
    const category = await this.categoryRepo.findById(id);
    if (!category) throw new NotFoundException('Category not found');

    if (parentId && parentId !== category.parentId) {
      const parent = await this.categoryRepo.findById(parentId);
      if (!parent) throw new NotFoundException('Parent category not found');
    }

    category.update(name, description, parentId);
    await this.categoryRepo.save(category);
    for (const event of category.pullEvents()) {
      await this.outboxService.saveEvent(
        null, 'Category', category.id, event.constructor.name, 'catalog-product-service', event
      );
    }
    return category;
  }
}

@Injectable()
export class DeleteCategoryUseCase {
  constructor(
    @Inject(CATEGORY_REPO_TOKEN) private readonly categoryRepo: ICategoryRepository,
    private readonly outboxService: OutboxService,
  ) {}

  async execute(id: string): Promise<void> {
    const category = await this.categoryRepo.findById(id);
    if (!category) throw new NotFoundException('Category not found');

    category.delete();
    await this.categoryRepo.save(category);
    for (const event of category.pullEvents()) {
      await this.outboxService.saveEvent(
        null, 'Category', category.id, event.constructor.name, 'catalog-product-service', event
      );
    }
  }
}

