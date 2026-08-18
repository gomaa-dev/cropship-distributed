import { Prisma } from '@prisma/client';
import { PromoUsageEntitySchema } from 'generated/zod';

import { DiscountType } from '@shared/domain/enums';
import { Money } from '@shared/domain/value-object/money.vo';
import { PromoCodeId } from '@promotion/domain/value-objects/promo-code-id.vo';

import { PromoUsage, PromoUsageProps } from '../../../domain/aggregates/promo-usage.entity';
import { PromoUsageId } from '../../../domain/value-objects';

export interface PromoUsagePersistenceProps {
  id: string;
  promoCodeId: string;
  orderId: string;
  customerId: string;
  discountType: DiscountType;
  discountValue: bigint;
  discountApplied: bigint;
  currency: string;
  orderTotalBefore: bigint;
  orderTotalAfter: bigint;
  usedAt: Date;
  ipAddress: string | null;
  userAgent: string | null;
  version: number;
  promoCode?: Prisma.PromoCodeEntityCreateWithoutUsagesInput;
  order?: Prisma.OrderEntityCreateWithoutPromoCodeInput;
}

export class PromoUsagePersistenceMapper {
  static toDomain(raw: unknown): PromoUsage {
    const validated = PromoUsageEntitySchema.parse(raw);

    const props: PromoUsageProps = {
      id: PromoUsageId.fromString(validated.id),
      promoCodeId: PromoCodeId.fromString(validated.promoCodeId),
      orderId: validated.orderId,
      customerId: validated.customerId,
      discountType: validated.discountType as DiscountType,
      discountValue: validated.discountValue,
      discountApplied: Money.fromCents(validated.discountApplied, validated.currency),
      orderTotalBefore: Money.fromCents(validated.orderTotalBefore, validated.currency),
      orderTotalAfter: Money.fromCents(validated.orderTotalAfter, validated.currency),
      usedAt: validated.usedAt,
      ipAddress: validated.ipAddress,
      userAgent: validated.userAgent,
      version: validated.version,
    };

    return PromoUsage.rehydrate(props);
  }

  static toDomainMany(raw: unknown[]): PromoUsage[] {
    return raw.map((i) => this.toDomain(i));
  }

  static toPersistence(usage: PromoUsage): PromoUsagePersistenceProps {
    return {
      id: usage.id.value,
      promoCodeId: usage.promoCodeId.value,
      orderId: usage.orderId,
      customerId: usage.customerId,
      discountType: usage.discountType,
      discountValue: usage.discountValue,
      discountApplied: usage.discountApplied.cents,
      currency: usage.discountApplied.currency,
      orderTotalBefore: usage.orderTotalBefore.cents,
      orderTotalAfter: usage.orderTotalAfter.cents,
      usedAt: usage.usedAt,
      ipAddress: usage.ipAddress,
      userAgent: usage.userAgent,
      version: usage.version,
    };
  }
}

