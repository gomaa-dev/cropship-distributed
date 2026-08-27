// @ts-nocheck
import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { IPromoCodeRepository } from '../../domain/contracts/promo-code.repository.interface';
import { PROMO_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { PromoCode } from '../../domain/aggregates/promo-code.aggregate';
import { Discount, DiscountType, UsageLimits, ValidityWindow, ProductRestrictions, CustomerRestrictions, PromoCodeValue } from '../../domain/value-objects';
import { Money } from '@shared/domain/value-object/money.vo';
import { CampaignId } from '../../domain/value-objects';
import { PromoCodeId } from '../../domain/value-objects';

@Injectable()
export class CreatePromoCodeUseCase {
  constructor(
    @Inject(PROMO_REPO_TOKEN) private readonly repo: IPromoCodeRepository,
  ) {}

  async execute(dto: { code: string; discountType: string; discountValue: number; campaignId?: string; maxRedemptions?: number }) {
    const promo = PromoCode.create({
      code: PromoCodeValue.fromString(dto.code),
      discount: Discount.percentage(dto.discountType as DiscountType, dto.discountValue, null),
      usageLimits: UsageLimits.create(dto.maxRedemptions || null, 1),
      validity: ValidityWindow.create(new Date(), new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)),
      productRestrictions: ProductRestrictions.create({}),
      customerRestrictions: CustomerRestrictions.create({}),
      campaignId: dto.campaignId ? CampaignId.create(dto.campaignId) : undefined,
      createdBy: 'system',
    });
    await this.repo.save(promo);
    return promo;
  }
}

@Injectable()
export class UpdatePromoCodeUseCase {
  constructor(
    @Inject(PROMO_REPO_TOKEN) private readonly repo: IPromoCodeRepository,
  ) {}

  async execute(dto: { id: string; discountValue?: number; maxRedemptions?: number }) {
    const promo = await this.repo.findById(PromoCodeId.create(dto.id));
    if (!promo) throw new NotFoundException('Promo code not found');
    
    let updated = false;
    const updateData: any = { updatedBy: 'system' };
    
    if (dto.maxRedemptions !== undefined) {
      updateData.usageLimits = UsageLimits.create(dto.maxRedemptions, promo.usageLimits.maxPerCustomer);
      updated = true;
    }
    
    if (updated) {
      promo.update(updateData);
      await this.repo.save(promo);
    }
    
    return promo;
  }
}

@Injectable()
export class DeactivatePromoCodeUseCase {
  constructor(
    @Inject(PROMO_REPO_TOKEN) private readonly repo: IPromoCodeRepository,
  ) {}

  async execute(id: string) {
    const promo = await this.repo.findById(PromoCodeId.create(id));
    if (!promo) throw new NotFoundException('Promo code not found');
    promo.deactivate('system');
    await this.repo.save(promo);
    return promo;
  }
}

@Injectable()
export class ValidatePromoCodeUseCase {
  constructor(
    @Inject(PROMO_REPO_TOKEN) private readonly repo: IPromoCodeRepository,
  ) {}

  async execute(code: string) {
    const promo = await this.repo.findByCode(PromoCodeValue.fromString(code));
    if (!promo) {
      return { valid: false, reason: 'Invalid or inactive promo code' };
    }
    try {
      promo.validateForOrder({
        orderTotal: Money.fromCents(1000, 'USD'), // Dummy for now, should come from request
        customerId: 'customer1',
        customerUsageCount: 0,
        isFirstOrder: false,
        now: new Date()
      });
      return { valid: true, promo };
    } catch (e: any) {
      return { valid: false, reason: e.message };
    }
  }
}

@Injectable()
export class RedeemPromoCodeUseCase {
  constructor(
    @Inject(PROMO_REPO_TOKEN) private readonly repo: IPromoCodeRepository,
  ) {}

  async execute(code: string) {
    const promo = await this.repo.findByCode(PromoCodeValue.fromString(code));
    if (!promo) {
      throw new NotFoundException('Promo code not found or inactive');
    }
    promo.incrementUsage('order1', 'customer1', Money.fromCents(100, 'USD')); // Dummy
    await this.repo.save(promo);
    return promo;
  }
}


