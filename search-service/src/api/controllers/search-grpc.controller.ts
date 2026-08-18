// @ts-nocheck
import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { SearchProductsUseCase, AutocompleteUseCase, GetSearchHistoryUseCase, ClearSearchHistoryUseCase, GetPopularSearchesUseCase, GetSearchAnalyticsUseCase } from '../../application/use-cases/search.use-cases';
import { CreateStockAlertUseCase, DeleteStockAlertUseCase, ListStockAlertsUseCase } from '../../application/use-cases/stock-alert.use-cases';

@Controller()
export class SearchGrpcController {
  constructor(
    private readonly searchProducts: SearchProductsUseCase,
    private readonly autocomplete: AutocompleteUseCase,
    private readonly getHistory: GetSearchHistoryUseCase,
    private readonly clearHistory: ClearSearchHistoryUseCase,
    private readonly getPopular: GetPopularSearchesUseCase,
    private readonly getAnalytics: GetSearchAnalyticsUseCase,
    private readonly createAlert: CreateStockAlertUseCase,
    private readonly deleteAlert: DeleteStockAlertUseCase,
    private readonly listAlerts: ListStockAlertsUseCase
  ) {}

  @GrpcMethod('SearchService', 'SearchProducts')
  async searchProductsMethod(data: any): Promise<any> {
    const results = await this.searchProducts.execute(data.userId, data.term, data.filters);
    return { results };
  }

  @GrpcMethod('SearchService', 'Autocomplete')
  async autocompleteMethod(data: any): Promise<any> {
    const results = await this.autocomplete.execute(data.term);
    return { suggestions: results };
  }

  @GrpcMethod('SearchService', 'GetSearchHistory')
  async getSearchHistoryMethod(data: any): Promise<any> {
    const results = await this.getHistory.execute(data.userId);
    return { history: results };
  }

  @GrpcMethod('SearchService', 'ClearSearchHistory')
  async clearSearchHistoryMethod(data: any): Promise<any> {
    await this.clearHistory.execute(data.userId);
    return { success: true };
  }

  @GrpcMethod('SearchService', 'GetPopularSearches')
  async getPopularSearchesMethod(data: any): Promise<any> {
    const results = await this.getPopular.execute(data.limit);
    return { searches: results };
  }

  @GrpcMethod('SearchService', 'GetSearchAnalytics')
  async getSearchAnalyticsMethod(data: any): Promise<any> {
    const results = await this.getAnalytics.execute();
    return { analytics: results };
  }

  @GrpcMethod('SearchService', 'CreateStockAlert')
  async createStockAlertMethod(data: any): Promise<any> {
    const alert = await this.createAlert.execute(data);
    return { alert: alert.getProps() };
  }

  @GrpcMethod('SearchService', 'DeleteStockAlert')
  async deleteStockAlertMethod(data: any): Promise<any> {
    await this.deleteAlert.execute(data.id);
    return { success: true };
  }

  @GrpcMethod('SearchService', 'ListStockAlerts')
  async listStockAlertsMethod(data: any): Promise<any> {
    const alerts = await this.listAlerts.execute(data.customerId);
    return { alerts: alerts.map(a => a.getProps()) };
  }
}
