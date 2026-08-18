import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductIndex, ProductIndexSchema } from './infrastructure/persistence/schemas/product-index.schema';
import { SearchHistory, SearchHistorySchema } from './infrastructure/persistence/schemas/search-history.schema';
import { PopularSearches, PopularSearchesSchema } from './infrastructure/persistence/schemas/popular-searches.schema';
import { StockAlert, StockAlertSchema } from './infrastructure/persistence/schemas/stock-alert.schema';

import { ProductIndexRepository } from './infrastructure/persistence/repositories/product-index.repository';
import { SearchHistoryRepository } from './infrastructure/persistence/repositories/search-history.repository';
import { PopularSearchesRepository } from './infrastructure/persistence/repositories/popular-searches.repository';
import { StockAlertRepository } from './infrastructure/persistence/repositories/stock-alert.repository';
import { SearchIndexReadRepository } from './infrastructure/persistence/repositories/search-read.repository';

import { SearchProductsUseCase, AutocompleteUseCase, GetSearchHistoryUseCase, ClearSearchHistoryUseCase, GetPopularSearchesUseCase, GetSearchAnalyticsUseCase } from './application/use-cases/search.use-cases';
import { CreateStockAlertUseCase, DeleteStockAlertUseCase, ListStockAlertsUseCase } from './application/use-cases/stock-alert.use-cases';
import { SearchCustomersQuery, SearchOrdersQuery, SearchSuppliersQuery } from './application/queries/cross-search.queries';

import { SearchGrpcController } from './api/controllers/search-grpc.controller';
import { ProductIndexConsumer } from './infrastructure/kafka/consumers/product-index.consumer';
import { StockAlertConsumer } from './infrastructure/kafka/consumers/stock-alert.consumer';
import { SEARCH_READ_REPO_TOKEN } from './domain/contracts/repository-tokens';

@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://localhost:27017/search'),
    MongooseModule.forFeature([
      { name: ProductIndex.name, schema: ProductIndexSchema },
      { name: SearchHistory.name, schema: SearchHistorySchema },
      { name: PopularSearches.name, schema: PopularSearchesSchema },
      { name: StockAlert.name, schema: StockAlertSchema },
    ]),
  ],
  controllers: [
    SearchGrpcController,
    ProductIndexConsumer,
    StockAlertConsumer,
  ],
  providers: [
    { provide: 'IProductIndexRepository', useClass: ProductIndexRepository },
    { provide: 'ISearchHistoryRepository', useClass: SearchHistoryRepository },
    { provide: 'IPopularSearchesRepository', useClass: PopularSearchesRepository },
    { provide: 'IStockAlertRepository', useClass: StockAlertRepository },
    SearchIndexReadRepository,
    { provide: SEARCH_READ_REPO_TOKEN, useClass: SearchIndexReadRepository },
    { provide: 'SEARCH_READ_REPOSITORY', useClass: SearchIndexReadRepository },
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
