import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { BaseRepository } from '@shared/infra/persistence/base.repository';
import { IStockAlertRepository } from '../../../domain/contracts/stock-alert.repository.interface';
import { StockAlert, StockAlertProps } from '../../../domain/aggregates/stock-alert.aggregate';
import { StockAlertPersistenceMapper } from '../mappers/stock-alert-persistence.mapper';
import { StockAlertPersistenceStrategy } from '../strategies/stock-alert-persistence.strategy';
import { StockAlertEntity } from '@prisma/client';

@Injectable()
export class StockAlertRepository
  extends BaseRepository<StockAlert, StockAlertProps, StockAlertEntity, StockAlertPersistenceStrategy>
  implements IStockAlertRepository
{
  constructor(prisma: PrismaService, strategy: StockAlertPersistenceStrategy) {
    super(prisma, strategy, 'stockAlertEntity');
  }

  async findByCustomerId(customerId: string): Promise<StockAlert[]> {
    const entities = await this.prisma.stockAlertEntity.findMany({
      where: { customerId, isActive: true },
    });
    return entities.map((entity: StockAlertEntity) => StockAlertPersistenceMapper.toDomain(entity));
  }

  async findActiveByProductId(productId: string): Promise<StockAlert[]> {
    const entities = await this.prisma.stockAlertEntity.findMany({
      where: { productId, isActive: true },
    });
    return entities.map((entity: StockAlertEntity) => StockAlertPersistenceMapper.toDomain(entity));
  }

  async countByCustomerId(customerId: string): Promise<number> {
    return this.prisma.stockAlertEntity.count({
      where: { customerId, isActive: true },
    });
  }

  async deactivateByProductId(productId: string): Promise<void> {
    await this.prisma.stockAlertEntity.updateMany({
      where: { productId, isActive: true },
      data: { isActive: false, notifiedAt: new Date() },
    });
  }

  async findById(id: string): Promise<StockAlert | null> {
    const entity = await this.prisma.stockAlertEntity.findUnique({
      where: { id },
    });
    return entity ? StockAlertPersistenceMapper.toDomain(entity) : null;
  }

  async delete(id: string): Promise<void> {
    await this.prisma.stockAlertEntity.delete({
      where: { id },
    });
  }

  protected trackState(aggregate: StockAlert): void {
    this.snapshots.set(aggregate, StockAlertPersistenceMapper.toPersistence(aggregate));
  }
}



