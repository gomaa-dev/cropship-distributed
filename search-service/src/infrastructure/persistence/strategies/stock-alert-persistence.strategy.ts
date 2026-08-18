import { Prisma, StockAlertEntity } from '@prisma/client';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';

import { StockAlert } from '../../../domain/aggregates/stock-alert.aggregate';
import { StockAlertPersistenceMapper } from '../mappers/stock-alert-persistence.mapper';

export class StockAlertPersistenceStrategy extends BasePersistenceStrategy<
  StockAlert,
  any,
  StockAlertEntity,
  Prisma.StockAlertEntityCreateInput,
  Prisma.StockAlertEntityUpdateInput
> {
  toPrismaCreate(domain: StockAlert): Prisma.StockAlertEntityCreateInput {
    const props = domain.toPersistence();
    return {
      id: props.id.value,
      isActive: props.isActive,
      notifiedAt: props.notifiedAt,
      createdAt: props.createdAt,
      version: props.version,
      customer: { connect: { id: props.customerId } },
      product: { connect: { id: props.productId } },
    };
  }

  toPrismaUpdateWithDiff(
    domain: StockAlert,
    original: StockAlertEntity,
  ): Prisma.StockAlertEntityUpdateInput {
    const current = StockAlertPersistenceMapper.toPersistence(domain);
    return this.computeDiff(original, current);
  }
}



