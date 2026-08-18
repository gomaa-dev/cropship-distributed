export type PaginationMetadata = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
};

// Shared Layer: Polished API output
export type PaginatedResult<T> = {
  data: ReadonlyArray<T>;
  pagination: PaginationMetadata;
};

// Shared Layer: Raw DB output
export type ListResult<T> = {
  items: ReadonlyArray<T>;
  total: number;
};
