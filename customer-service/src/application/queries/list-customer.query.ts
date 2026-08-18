/**
 * List Customer Query
 * Interface describing pagination and filtering for listing customer items
 */
export interface ListCustomerQuery {
  page?: number;
  pageSize?: number;
  // search?: string;
  // sortBy?: string;
  // sortOrder?: 'asc' | 'desc';
}
