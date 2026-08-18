/**
 * List Cart Query
 * Interface describing pagination and filtering for listing cart items
 */
export interface ListCartQuery {
  page?: number;
  pageSize?: number;
  // search?: string;
  // sortBy?: string;
  // sortOrder?: 'asc' | 'desc';
}
