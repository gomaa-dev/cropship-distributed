import { ListResult } from '@shared/common/utils/pagination/types/pagination.types';

import { ProductListingDTO } from '../../application/mappers/product-dto.mapper';

/**
 * Criteria for searching/filtering products
 */
export interface ProductSearchCriteria {
  search?: string;
  categoryId?: string;
  parentCategoryId?: string;
  supplierId?: string;
  isActive?: boolean;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * Product Read Repository Abstract Class (Port)
 * Optimized for query operations - returns DTOs directly, not aggregates
 * Implementation will be in the infrastructure layer
 */
export abstract class IProductReadRepository {
  /**
   * Search and filter products with pagination
   * Returns DTOs directly for high-performance read operations
   */
  abstract search(criteria: ProductSearchCriteria): Promise<ListResult<ProductListingDTO>>;

  /**
   * Get most selling products based on aggregated order items volume
   * @param limit - Maximum number of products to return
   * @param offset - Number of products to skip
   */
  abstract getMostSelling(limit: number, offset: number): Promise<ListResult<ProductListingDTO>>;

  /**
   * Count products matching criteria (without fetching)
   */
  abstract countByCriteria(criteria: Omit<ProductSearchCriteria, 'page' | 'limit' | 'sortBy' | 'sortOrder'>): Promise<number>;
}

