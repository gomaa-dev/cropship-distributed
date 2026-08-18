import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';

import { Money } from '@shared/domain/value-object/money.vo';
import { PromoCodeId } from '@promotion/domain/value-objects/promo-code-id.vo';

import {
  PromoCodeCreatedEvent,
  PromoCodeDeactivatedEvent,
  PromoCodeExhaustedEvent,
  PromoCodeRedeemedEvent,
} from '../events';
import {
  CustomerNotEligibleForPromoException,
  CustomerUsageLimitExceededException,
  MinimumOrderValueNotMetException,
  PromoCodeExhaustedException,
  PromoCodeExpiredException,
  PromoCodeNotActiveException,
} from '../exceptions/promotion.exceptions';
import {
  CampaignId,
  CustomerRestrictions,
  Discount,
  ProductRestrictions,
  PromoCodeValue,
  UsageLimits,
  ValidityWindow,
} from '../value-objects';

export interface PromoCodeProps {
  id: PromoCodeId;
  campaignId: CampaignId | null;
  code: PromoCodeValue;
  discount: Discount;
  usageLimits: UsageLimits;
  validity: ValidityWindow;
  productRestrictions: ProductRestrictions;
  customerRestrictions: CustomerRestrictions;
  isActive: boolean;
  minOrderValue: Money | null;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string | null;
  version: number;
}

export class PromoCode extends BaseAggregateRoot<PromoCodeProps> {
  private constructor(private readonly _props: PromoCodeProps) {
    super();
    this.hydrateVersion(_props.version);
  }

  static create(data: {
    campaignId?: CampaignId;
    code: PromoCodeValue;
    discount: Discount;
    usageLimits: UsageLimits;
    validity: ValidityWindow;
    productRestrictions: ProductRestrictions;
    customerRestrictions: CustomerRestrictions;
    minOrderValue?: Money;
    createdBy: string;
  }): PromoCode {
    const promoCode = new PromoCode({
      id: PromoCodeId.create(),
      campaignId: data.campaignId ?? null,
      code: data.code,
      discount: data.discount,
      usageLimits: data.usageLimits,
      validity: data.validity,
      productRestrictions: data.productRestrictions,
      customerRestrictions: data.customerRestrictions,
      minOrderValue: data.minOrderValue ?? null,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: data.createdBy,
      updatedBy: null,
      version: 1,
    });

    promoCode.addEvent(
      new PromoCodeCreatedEvent(promoCode.id.value, {
        campaignId: promoCode._props.campaignId?.value ?? null,
        code: promoCode._props.code.value,
      }),
    );

    return promoCode;
  }

  static rehydrate(props: PromoCodeProps): PromoCode {
    return new PromoCode(props);
  }

  get id(): PromoCodeId {
    return this._props.id;
  }
  get code(): PromoCodeValue {
    return this._props.code;
  }
  get discount(): Discount {
    return this._props.discount;
  }
  get usageLimits(): UsageLimits {
    return this._props.usageLimits;
  }
  get validity(): ValidityWindow {
    return this._props.validity;
  }
  get isActive(): boolean {
    return this._props.isActive;
  }

  get campaignId(): CampaignId | null {
    return this._props.campaignId;
  }

  get productRestrictions(): ProductRestrictions {
    return this._props.productRestrictions;
  }

  get customerRestrictions(): CustomerRestrictions {
    return this._props.customerRestrictions;
  }

  get minOrderValue(): Money | null {
    return this._props.minOrderValue;
  }

  get createdAt(): Date {
    return this._props.createdAt;
  }

  get updatedAt(): Date {
    return this._props.updatedAt;
  }

  get createdBy(): string {
    return this._props.createdBy;
  }

  get updatedBy(): string | null {
    return this._props.updatedBy;
  }

  override get version(): number {
    return this._props.version;
  }

  override getOriginalState(): PromoCodeProps {
    return { ...this._props };
  }

  validateForOrder(context: {
    orderTotal: Money;
    customerId: string;
    customerUsageCount: number;
    isFirstOrder: boolean;
    now: Date;
  }): void {
    if (!this._props.isActive) {
      throw new PromoCodeNotActiveException({ code: this._props.code.value });
    }

    if (!this._props.validity.isWithinWindow(context.now)) {
      throw new PromoCodeExpiredException({
        code: this._props.code.value,
        validUntil: this._props.validity.validUntil,
      });
    }

    if (!this._props.usageLimits.hasAvailableUses()) {
      throw new PromoCodeExhaustedException({ code: this._props.code.value });
    }

    if (!this._props.usageLimits.customerCanUse(context.customerUsageCount)) {
      throw new CustomerUsageLimitExceededException({
        code: this._props.code.value,
        customerId: context.customerId,
        usageCount: context.customerUsageCount,
      });
    }

    if (
      !this._props.customerRestrictions.canCustomerUse(context.customerId, context.isFirstOrder)
    ) {
      throw new CustomerNotEligibleForPromoException({
        code: this._props.code.value,
        customerId: context.customerId,
      });
    }

    if (this._props.minOrderValue && context.orderTotal.cents < this._props.minOrderValue.cents) {
      throw new MinimumOrderValueNotMetException({
        code: this._props.code.value,
        orderTotal: context.orderTotal.cents,
        minOrderValue: this._props.minOrderValue.cents,
      });
    }
  }

  calculateDiscount(orderTotal: Money, deliveryFee?: Money): Money {
    return this._props.discount.calculateDiscount(orderTotal, deliveryFee);
  }

  incrementUsage(orderId: string, customerId: string, appliedAmount: Money): void {
    if (!this._props.usageLimits.hasAvailableUses()) {
      throw new PromoCodeExhaustedException({ code: this._props.code.value });
    }

    this._props.usageLimits = UsageLimits.rehydrate(
      this._props.usageLimits.maxTotal,
      this._props.usageLimits.maxPerCustomer,
      this._props.usageLimits.currentCount + 1,
    );
    this._props.updatedAt = new Date();

    this.addEvent(
      new PromoCodeRedeemedEvent(this.id.value, {
        code: this._props.code.value,
        orderId,
        customerId,
        discountAmount: Number(appliedAmount.cents),
      }),
    );

    if (!this._props.usageLimits.hasAvailableUses()) {
      this.addEvent(
        new PromoCodeExhaustedEvent(this.id.value, {
          code: this._props.code.value,
        }),
      );
    }
  }

  decrementUsage(): void {
    if (this._props.usageLimits.currentCount > 0) {
      this._props.usageLimits = UsageLimits.rehydrate(
        this._props.usageLimits.maxTotal,
        this._props.usageLimits.maxPerCustomer,
        this._props.usageLimits.currentCount - 1,
      );
      this._props.updatedAt = new Date();
    }
  }

  deactivate(adminId: string): void {
    this._props.isActive = false;
    this._props.updatedAt = new Date();
    this._props.updatedBy = adminId;

    this.addEvent(
      new PromoCodeDeactivatedEvent(this.id.value, {
        code: this._props.code.value,
        reason: 'Admin Deactivated',
      }),
    );
  }

  update(data: {
    usageLimits?: UsageLimits;
    validity?: ValidityWindow;
    isActive?: boolean;
    updatedBy: string;
  }): void {
    if (data.usageLimits) this._props.usageLimits = data.usageLimits;
    if (data.validity) this._props.validity = data.validity;
    if (data.isActive !== undefined) this._props.isActive = data.isActive;

    this._props.updatedAt = new Date();
    this._props.updatedBy = data.updatedBy;
  }

  toObject(): PromoCodeProps {
    return { ...this._props };
  }
}

