import { CategoryId } from '@catalog-product/domain/value-objects/category-id.vo';
import { Category } from '../aggregates/category.aggregate';

export abstract class ICategoryRepository {
  abstract findById(id: CategoryId): Promise<Category | null>;
  abstract findByNameEn(nameEn: string): Promise<Category | null>;
  abstract findBySlug(slug: string): Promise<Category | null>;
  abstract save(category: Category): Promise<void>;
  abstract delete(id: CategoryId): Promise<void>;
}


