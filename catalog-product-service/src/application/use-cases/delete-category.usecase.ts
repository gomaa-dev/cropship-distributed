import { Injectable } from '@nestjs/common';
import { BaseUseCase } from '@shared/domain/base/usecase.base';
import { DeleteCategoryCommand } from '../commands/delete-category.command';
import { ICategoryRepository } from '../../domain/contracts/category.repository.interface';
import { CategoryId } from '@catalog-product/domain/value-objects/category-id.vo';
import { CategoryNotFoundException } from '../../domain/exceptions/category.exceptions';

@Injectable()
export class DeleteCategoryUseCase extends BaseUseCase<DeleteCategoryCommand, void> {
  constructor(private readonly categoryRepo: ICategoryRepository) {
    super();
  }

  async execute(command: DeleteCategoryCommand): Promise<void> {
    const category = await this.categoryRepo.findById(CategoryId.fromString(command.id as any));
    if (!category) {
      throw new CategoryNotFoundException(command.id);
    }

    // In a real scenario, check if it has children or products attached
    await this.categoryRepo.delete(category.id);
  }
}


