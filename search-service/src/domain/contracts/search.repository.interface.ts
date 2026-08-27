import { ProductListingDTO } from '@shared/contracts/product/dtos/product.dto';

export interface SearchProductsFilters {
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
}

export type SearchProductsSort = 'relevance' | 'price_asc' | 'price_desc' | 'newest' | 'popularity';

export interface SearchProductsPagination {
  page: number;
  limit: number;
}

export interface SearchProductsResult {
  data: (ProductListingDTO & { relevanceScore: number })[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  suggestion?: string;
}

export interface AutocompleteSuggestions {
  products: { nameAr: string; nameEn: string; id: string }[];
  categories: { nameAr: string; nameEn: string }[];
}

export interface ISearchRepository {
  searchProducts(
    query: string,
    filters: SearchProductsFilters,
    sort: SearchProductsSort,
    pagination: SearchProductsPagination,
  ): Promise<SearchProductsResult>;

  autocomplete(query: string): Promise<AutocompleteSuggestions>;
}



