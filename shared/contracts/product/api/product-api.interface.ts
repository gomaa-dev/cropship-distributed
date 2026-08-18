import { ProductId } from '@shared/domain/value-object/product-id.vo';
import { CreateProductRequestDto } from '../dtos/create-product.request.dto';
import { ProductDTO } from '../dtos/product.dto';

/**
 * Product API Abstract Class
 * Public API contract for Product module
 * Exported to other modules for cross-module communication
 *
 * Using abstract class for DI - no @Inject() needed
 */
export abstract class IProductAPI {
  abstract findById(id: ProductId): ProductDTO | Promise<ProductDTO>;
  abstract create(data: CreateProductRequestDto): Promise<ProductDTO>;
}
