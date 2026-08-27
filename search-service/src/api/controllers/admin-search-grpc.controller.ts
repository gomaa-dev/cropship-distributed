import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { SearchCustomersQuery } from '../../application/queries/search-customers.query';
import { SearchOrdersQuery } from '../../application/queries/search-orders.query';
import { SearchSuppliersQuery } from '../../application/queries/search-suppliers.query';
import { GetSearchAnalyticsUseCase } from '../../application/use-cases/get-search-analytics.usecase';
import { SearchAnalyticsDto } from '@shared/dtos/search/search-analytics.dto';
import { SearchCustomersDto } from '@shared/dtos/search/search-customers.dto';
import { SearchOrdersDto } from '@shared/dtos/search/search-orders.dto';
import { SearchSuppliersDto } from '@shared/dtos/search/search-suppliers.dto';

@Controller()
export class AdminSearchGrpcController {
  constructor(
    private readonly searchOrdersQuery: SearchOrdersQuery,
    private readonly searchCustomersQuery: SearchCustomersQuery,
    private readonly searchSuppliersQuery: SearchSuppliersQuery,
    private readonly getSearchAnalyticsUseCase: GetSearchAnalyticsUseCase,
  ) {}

  @GrpcMethod('SearchService', 'AdminSearchSearchOrders')
  async searchOrders(data: SearchOrdersDto) {
    return this.searchOrdersQuery.execute(data);
  }

  @GrpcMethod('SearchService', 'AdminSearchSearchCustomers')
  async searchCustomers(data: SearchCustomersDto) {
    return this.searchCustomersQuery.execute(data);
  }

  @GrpcMethod('SearchService', 'AdminSearchSearchSuppliers')
  async searchSuppliers(data: SearchSuppliersDto) {
    return this.searchSuppliersQuery.execute(data);
  }

  @GrpcMethod('SearchService', 'AdminSearchGetAnalytics')
  async getAnalytics(data: SearchAnalyticsDto) {
    return this.getSearchAnalyticsUseCase.execute(data);
  }
}
