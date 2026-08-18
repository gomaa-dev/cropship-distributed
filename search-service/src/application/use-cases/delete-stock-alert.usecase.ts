import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { IStockAlertRepository } from '../../domain/contracts/stock-alert.repository.interface';
import { StockAlertAuthorizationException } from '../../domain/exceptions/search.exceptions';
import { PrismaService } from '@shared/modules/database/prisma.service';

@Injectable()
export class DeleteStockAlertUseCase {
  constructor(
    @Inject('IStockAlertRepository')
    private readonly repository: IStockAlertRepository,
    private readonly prisma: PrismaService,
  ) {}

  async execute(id: string, userId: string): Promise<void> {
    const customer = await this.prisma.customerEntity.findUnique({
      where: { userId },
      select: { id: true },
    });
    if (!customer) {
      throw new NotFoundException(`Customer profile for user ${userId} not found`);
    }
    const customerId = customer.id;

    const alert = await this.repository.findById(id);
    
    if (!alert) {
      return;
    }

    if (alert.customerId !== customerId) {
      throw new StockAlertAuthorizationException({ alertId: id, customerId });
    }

    await this.repository.delete(id);
  }
}


