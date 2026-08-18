import { Injectable, Inject } from '@nestjs/common';
import { IStockAlertRepository } from '../../domain/contracts/stock-alert.repository.interface';
import { StockAlertAggregate } from '../../domain/aggregates/stock-alert.aggregate';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CreateStockAlertUseCase {
  constructor(
    @Inject('IStockAlertRepository') private readonly stockAlertRepo: IStockAlertRepository
  ) {}
  async execute(dto: any): Promise<StockAlertAggregate> {
    const alert = new StockAlertAggregate({
      id: uuidv4(),
      customerId: dto.customerId,
      productId: dto.productId,
      isActive: true,
      createdAt: new Date()
    });
    await this.stockAlertRepo.save(alert);
    return alert;
  }
}

@Injectable()
export class DeleteStockAlertUseCase {
  constructor(
    @Inject('IStockAlertRepository') private readonly stockAlertRepo: IStockAlertRepository
  ) {}
  async execute(id: string): Promise<void> {
    await this.stockAlertRepo.delete(id);
  }
}

@Injectable()
export class ListStockAlertsUseCase {
  constructor(
    @Inject('IStockAlertRepository') private readonly stockAlertRepo: IStockAlertRepository
  ) {}
  async execute(customerId: string): Promise<StockAlertAggregate[]> {
    return this.stockAlertRepo.findByCustomerId(customerId);
  }
}

