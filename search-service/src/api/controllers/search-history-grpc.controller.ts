import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { ClearSearchHistoryUseCase } from '../../application/use-cases/clear-search-history.usecase';
import { GetSearchHistoryUseCase } from '../../application/use-cases/get-search-history.usecase';

export interface SearchHistoryUserPayload {
  userId: string;
}

@Controller()
export class SearchHistoryGrpcController {
  constructor(
    private readonly getUseCase: GetSearchHistoryUseCase,
    private readonly clearUseCase: ClearSearchHistoryUseCase,
  ) {}

  @GrpcMethod('SearchService', 'SearchHistoryGetHistory')
  async getHistory(data: SearchHistoryUserPayload) {
    return this.getUseCase.execute(data.userId);
  }

  @GrpcMethod('SearchService', 'SearchHistoryClearHistory')
  async clearHistory(data: SearchHistoryUserPayload) {
    await this.clearUseCase.execute(data.userId);
  }
}
