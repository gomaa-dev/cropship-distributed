import { StockAlertEntity } from '@prisma/client';
import { StockAlertEntitySchema } from 'generated/zod';

import { StockAlert } from '../../../domain/aggregates/stock-alert.aggregate';
import { StockAlertId } from '../../../domain/aggregates/value-objects/stock-alert-id.vo';

export interface StockAlertPersistenceProps {
  id: string;
  customerId: string;
  productId: string;
  isActive: boolean;
  notifiedAt: Date | null;
  createdAt: Date;
  version: number;
}

export class StockAlertPersistenceMapper {
  public static toDomain(entity: unknown): StockAlert {
    const data = StockAlertEntitySchema.parse(entity);
    return StockAlert.rehydrate({
      id: StockAlertId.fromString(data.id),
      customerId: data.customerId,
      productId: data.productId,
      isActive: data.isActive,
      notifiedAt: data.notifiedAt,
      createdAt: data.createdAt,
      version: data.version,
    });
  }

  public static toPersistence(aggregate: StockAlert): StockAlertPersistenceProps {
    return {
      id: aggregate.id.value,
      customerId: aggregate.customerId,
      productId: aggregate.productId,
      isActive: aggregate.isActive,
      notifiedAt: aggregate.notifiedAt,
      createdAt: aggregate.createdAt,
      version: aggregate.version,
    };
  }
}

