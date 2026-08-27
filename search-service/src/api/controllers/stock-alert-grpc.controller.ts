import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { CreateStockAlertUseCase } from '../../application/use-cases/create-stock-alert.usecase';
import { DeleteStockAlertUseCase } from '../../application/use-cases/delete-stock-alert.usecase';
import { ListStockAlertsUseCase } from '../../application/use-cases/list-stock-alerts.usecase';
import { CreateStockAlertDto } from '@shared/dtos/search/create-stock-alert.dto';

export interface StockAlertUserPayload {
  userId: string;
}

export interface StockAlertDeletePayload {
  userId: string;
  id: string;
}

@Controller()
export class StockAlertGrpcController {
  constructor(
    private readonly createUseCase: CreateStockAlertUseCase,
    private readonly listUseCase: ListStockAlertsUseCase,
    private readonly deleteUseCase: DeleteStockAlertUseCase,
  ) {}

  @GrpcMethod('SearchService', 'StockAlertCreate')
  async create(data: CreateStockAlertDto & StockAlertUserPayload) {
    return this.createUseCase.execute(data, data.userId);
  }

  @GrpcMethod('SearchService', 'StockAlertList')
  async list(data: StockAlertUserPayload) {
    return this.listUseCase.execute(data.userId);
  }

  @GrpcMethod('SearchService', 'StockAlertDelete')
  async delete(data: StockAlertDeletePayload) {
    await this.deleteUseCase.execute(data.id, data.userId);
  }
}
