import { PaginatedResult, PaginationMetadata } from '../types/pagination.types';

/**
 * Pagination utility functions
 */
export class PaginationUtil {
  /**
   * Calculate pagination metadata based on total count
   */
  static getMetadata(total: number, limit: number, page: number): PaginationMetadata {
    const safeLimit = limit > 0 ? limit : 10;
    const safeTotal = total > 0 ? total : 0;
    const totalPages = Math.ceil(safeTotal / safeLimit) || 0;
    const currentPage = page > 0 ? page : 1;
    return {
      page: currentPage,
      limit,
      total,
      totalPages,
      hasNext: page < totalPages,
      hasPrevious: page > 1,
    };
  }

  /**
   * Create a paginated response with data and metadata
   */
  static paginate<T>(
    data: ReadonlyArray<T>,
    total: number,
    limit: number,
    page: number,
  ): PaginatedResult<T> {
    return {
      data,
      pagination: PaginationUtil.getMetadata(total, limit, page),
    };
  }
}
