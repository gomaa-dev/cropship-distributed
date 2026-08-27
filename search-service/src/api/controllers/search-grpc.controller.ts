import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { AutocompleteUseCase } from '../../application/use-cases/autocomplete.usecase';
import { SearchProductsUseCase } from '../../application/use-cases/search-products.usecase';
import { GetPopularSearchesUseCase } from '../../application/use-cases/get-popular-searches.usecase';
import { AutocompleteDto } from '@shared/dtos/search/autocomplete.dto';
import { SearchProductsDto } from '@shared/dtos/search/search-products.dto';

export interface EmptyPayload {}

@Controller()
export class SearchGrpcController {
  constructor(
    private readonly searchProductsUseCase: SearchProductsUseCase,
    private readonly autocompleteUseCase: AutocompleteUseCase,
    private readonly getPopularSearchesUseCase: GetPopularSearchesUseCase,
  ) {}

  @GrpcMethod('SearchService', 'SearchProducts')
  async searchProducts(data: SearchProductsDto & { userId?: string }) {
    return this.searchProductsUseCase.execute(data, data.userId);
  }

  @GrpcMethod('SearchService', 'SearchAutocomplete')
  async autocomplete(data: AutocompleteDto) {
    return this.autocompleteUseCase.execute(data);
  }

  @GrpcMethod('SearchService', 'GetPopularSearches')
  async getPopularSearches(_data: EmptyPayload) {
    return this.getPopularSearchesUseCase.execute();
  }
}
