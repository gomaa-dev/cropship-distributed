import { Module } from '@nestjs/common';
import { SearchRepository } from './infrastructure/persistence/repositories/search.repository';
import { SearchHistoryRepository } from './infrastructure/persistence/repositories/search-history.repository';
import { StockAlertRepository } from './infrastructure/persistence/repositories/stock-alert.repository';
import { SearchAnalyticsRepository } from './infrastructure/persistence/repositories/search-analytics.repository';

import { SearchProductsUseCase } from './application/use-cases/search-products.usecase';
import { AutocompleteUseCase } from './application/use-cases/autocomplete.usecase';
import { GetSearchHistoryUseCase } from './application/use-cases/get-search-history.usecase';
import { ClearSearchHistoryUseCase } from './application/use-cases/clear-search-history.usecase';
import { GetPopularSearchesUseCase } from './application/use-cases/get-popular-searches.usecase';
import { GetSearchAnalyticsUseCase } from './application/use-cases/get-search-analytics.usecase';
import { CreateStockAlertUseCase } from './application/use-cases/create-stock-alert.usecase';
import { DeleteStockAlertUseCase } from './application/use-cases/delete-stock-alert.usecase';
import { ListStockAlertsUseCase } from './application/use-cases/list-stock-alerts.usecase';
import { SearchCustomersQuery } from './application/queries/search-customers.query';
import { SearchOrdersQuery } from './application/queries/search-orders.query';
import { SearchSuppliersQuery } from './application/queries/search-suppliers.query';

import { SearchGrpcController } from './api/controllers/search-grpc.controller';

@Module({
  imports: [],
  controllers: [
    SearchGrpcController,
  ],
  providers: [
    { provide: 'ISearchRepository', useClass: SearchRepository },
    { provide: 'ISearchAnalyticsRepository', useClass: SearchAnalyticsRepository },
    { provide: 'IStockAlertRepository', useClass: StockAlertRepository },
    SearchHistoryRepository,
    SearchProductsUseCase,
    AutocompleteUseCase,
    GetSearchHistoryUseCase,
    ClearSearchHistoryUseCase,
    GetPopularSearchesUseCase,
    GetSearchAnalyticsUseCase,
    CreateStockAlertUseCase,
    DeleteStockAlertUseCase,
    ListStockAlertsUseCase,
    SearchCustomersQuery,
    SearchOrdersQuery,
    SearchSuppliersQuery,
  ],
})
export class SearchServiceModule {}
