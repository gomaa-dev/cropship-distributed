import { DiscountType } from '@shared/domain/enums';
import { Money } from '@shared/domain/value-object/money.vo';
import { PromoCodeId } from '@promotion/domain/value-objects/promo-code-id.vo';

import { PromoUsageId } from '../value-objects';

export interface PromoUsageProps {
  id: PromoUsageId;
  promoCodeId: PromoCodeId;
  orderId: string;
  customerId: string;
  discountType: DiscountType;
  discountValue: bigint;
  discountApplied: Money;
  orderTotalBefore: Money;
  orderTotalAfter: Money;
  usedAt: Date;
  ipAddress: string | null;
  userAgent: string | null;
  version: number;
}

export class PromoUsage {
  private constructor(private readonly _props: PromoUsageProps) {}

  static create(data: {
    promoCodeId: PromoCodeId;
    orderId: string;
    customerId: string;
    discountType: DiscountType;
    discountValue: bigint;
    discountApplied: Money;
    orderTotalBefore: Money;
    orderTotalAfter: Money;
    ipAddress?: string;
    userAgent?: string;
  }): PromoUsage {
    return new PromoUsage({
      id: PromoUsageId.create(),
      promoCodeId: data.promoCodeId,
      orderId: data.orderId,
      customerId: data.customerId,
      discountType: data.discountType,
      discountValue: data.discountValue,
      discountApplied: data.discountApplied,
      orderTotalBefore: data.orderTotalBefore,
      orderTotalAfter: data.orderTotalAfter,
      usedAt: new Date(),
      ipAddress: data.ipAddress ?? null,
      userAgent: data.userAgent ?? null,
      version: 1,
    });
  }

  static rehydrate(props: PromoUsageProps): PromoUsage {
    return new PromoUsage(props);
  }

  get id(): PromoUsageId {
    return this._props.id;
  }
  get promoCodeId(): PromoCodeId {
    return this._props.promoCodeId;
  }
  get customerId(): string {
    return this._props.customerId;
  }
  get orderId(): string {
    return this._props.orderId;
  }

  get discountType(): DiscountType {
    return this._props.discountType;
  }

  get discountValue(): bigint {
    return this._props.discountValue;
  }

  get discountApplied(): Money {
    return this._props.discountApplied;
  }

  get orderTotalBefore(): Money {
    return this._props.orderTotalBefore;
  }

  get orderTotalAfter(): Money {
    return this._props.orderTotalAfter;
  }

  get usedAt(): Date {
    return this._props.usedAt;
  }

  get ipAddress(): string | null {
    return this._props.ipAddress;
  }

  get userAgent(): string | null {
    return this._props.userAgent;
  }

  get version(): number {
    return this._props.version;
  }

  toObject(): PromoUsageProps {
    return { ...this._props };
  }
}

