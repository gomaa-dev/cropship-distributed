import { PaginatedResult } from '@shared/common/utils/pagination/types/pagination.types';
import { PaginationDto } from '@shared/common/utils/pagination/dtos/pagination.dto';
import { ListProductsRequestDto } from '../../application/dtos/requests/list-products.request.dto';
import { ProductListingDTO } from '../mappers/product-dto.mapper';

/**
 * Product Query Service Interface
 * Defines the contract for read-only product operations
 */
export abstract class IProductQueryService {
  /**
   * List products with filters and pagination
   * @param query - Filter and pagination criteria
   */
  abstract list(query: ListProductsRequestDto): Promise<PaginatedResult<ProductListingDTO>>;

  /**
   * Get most selling products based on order volume
   * @param query - Pagination criteria
   */
  abstract getMostSelling(query: PaginationDto): Promise<PaginatedResult<ProductListingDTO>>;
}


