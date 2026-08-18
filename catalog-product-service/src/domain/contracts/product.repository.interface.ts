import { ProductId } from '@catalog-product/domain/value-objects/product-id.vo';
import { Product } from '../aggregates/product.aggregate';

/**
 * Product Repository Abstract Class (Port)
 * Defines the contract for product data access operations (Write Side)
 * Implementation will be in the infrastructure layer
 *
 * Using abstract class for DI - no @Inject() needed
 */
export abstract class IProductRepository {
  /**
   * Find product by ID
   * @param id - Product identifier
   */
  abstract findById(id: ProductId): Promise<Product | null>;

  /**
   * Save product aggregate (create or update)
   * @param product - Product aggregate root
   */
  abstract save(product: Product): Promise<void>;
}


