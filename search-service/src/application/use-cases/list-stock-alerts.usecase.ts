import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import type { IStockAlertRepository } from '../../domain/contracts/stock-alert.repository.interface';
import { PrismaService } from '@shared/modules/database/prisma.service';

@Injectable()
export class ListStockAlertsUseCase {
  constructor(
    @Inject('IStockAlertRepository')
    private readonly repository: IStockAlertRepository,
    private readonly prisma: PrismaService,
  ) {}

  async execute(userId: string) {
    const customer = await this.prisma.customerEntity.findUnique({
      where: { userId },
      select: { id: true },
    });
    if (!customer) {
      throw new NotFoundException(`Customer profile for user ${userId} not found`);
    }
    const customerId = customer.id;
    const alerts = await this.repository.findByCustomerId(customerId);
    
    // Enrich with product names
    const productIds = alerts.map(a => a.productId);
    const products = await this.prisma.productEntity.findMany({
      where: { id: { in: productIds } },
      select: { id: true, nameEn: true },
    });

    const productMap = new Map(products.map(p => [p.id, p.nameEn]));

    return alerts.map(alert => ({
      id: alert.id,
      productId: alert.productId,
      productName: productMap.get(alert.productId) || 'Unknown Product',
      isActive: alert.isActive,
      createdAt: alert.createdAt,
    }));
  }
}


