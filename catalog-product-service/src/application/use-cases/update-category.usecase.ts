import { Injectable } from '@nestjs/common';
import { BaseUseCase } from '@shared/domain/base/usecase.base';
import { UpdateCategoryCommand } from '../commands/update-category.command';
import { ICategoryRepository } from '../../domain/contracts/category.repository.interface';
import { CategoryId } from '@catalog-product/domain/value-objects/category-id.vo';
import { Slug } from '@catalog-product/domain/value-objects/slug.vo';
import { 
  CategoryNotFoundException, 
  CategoryAlreadyExistsException, 
  ParentCategoryNotFoundException 
} from '../../domain/exceptions/category.exceptions';

@Injectable()
export class UpdateCategoryUseCase extends BaseUseCase<UpdateCategoryCommand, void> {
  constructor(private readonly categoryRepo: ICategoryRepository) {
    super();
  }

  async execute(command: UpdateCategoryCommand): Promise<void> {
    // 1. Find category
    const category = await this.categoryRepo.findById(CategoryId.fromString(command.id as any));
    if (!category) {
      throw new CategoryNotFoundException(command.id);
    }

    // 2. Validate nameEn if changed
    if (command.nameEn && command.nameEn !== category.nameEn) {
      const existingName = await this.categoryRepo.findByNameEn(command.nameEn);
      if (existingName) {
        throw new CategoryAlreadyExistsException(command.nameEn);
      }
    }

    let slug: Slug | undefined;
    if (command.slug) {
      slug = Slug.create(command.slug);
      if (!slug.equals(category.slug)) {
        const existingSlug = await this.categoryRepo.findBySlug(slug.value);
        if (existingSlug) {
          throw new CategoryAlreadyExistsException(slug.value);
        }
      }
    }

    // 3. Validate parent if exists and changed
    let parentId: CategoryId | null | undefined;
    if (command.parentId !== undefined) {
      if (command.parentId === null) {
        parentId = null;
      } else {
        parentId = CategoryId.fromString(command.parentId);
        if (!parentId.equals(category.parentId || CategoryId.create())) { // simplistic check
          const parent = await this.categoryRepo.findById(parentId);
          if (!parent) {
            throw new ParentCategoryNotFoundException(command.parentId);
          }
        }
      }
    }

    // 4. Update aggregate
    category.update({
      nameEn: command.nameEn,
      nameAr: command.nameAr,
      slug: slug,
      descriptionEn: command.descriptionEn,
      descriptionAr: command.descriptionAr,
      imageUrl: command.imageUrl,
      parentId: parentId,
      isActive: command.isActive,
      sortOrder: command.sortOrder,
    });

    // 5. Save
    await this.categoryRepo.save(category);
  }
}


