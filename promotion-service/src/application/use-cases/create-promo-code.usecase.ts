import { Injectable } from '@nestjs/common';

import { Money } from '@shared/domain/value-object/money.vo';

import { IPromoCodeRepository } from '../../domain/contracts/promo-code.repository.interface';
import { PromoCode } from '../../domain/aggregates/promo-code.aggregate';
import {
  CampaignId,
  CustomerRestrictions,
  Discount,
  ProductRestrictions,
  PromoCodeValue,
  UsageLimits,
  ValidityWindow,
} from '../../domain/value-objects';
import { CreatePromoCodeCommand } from '../commands/create-promo-code.command';

@Injectable()
export class CreatePromoCodeUseCase {
  constructor(private readonly promoCodeRepository: IPromoCodeRepository) {}

  async execute(command: CreatePromoCodeCommand): Promise<PromoCode> {
    const promoCode = PromoCode.create({
      campaignId: command.campaignId ? CampaignId.fromString(command.campaignId) : undefined,
      code: PromoCodeValue.fromString(command.code),
      discount: Discount.fromRaw(
        command.discountType,
        Number(command.discountValue),
        command.currency ?? 'EGP',
        command.maxDiscountAmount ?? null,
      ),
      usageLimits: UsageLimits.create(command.maxUsesTotal ?? null, command.maxUsesPerCustomer),
      validity: ValidityWindow.create(command.validFrom, command.validUntil),
      productRestrictions: ProductRestrictions.create({
        applicableProductIds: command.applicableProductIds,
        applicableCategoryIds: command.applicableCategoryIds,
        excludedProductIds: command.excludedProductIds,
      }),
      customerRestrictions: CustomerRestrictions.create({
        restrictToCustomerIds: command.restrictToCustomerIds,
        restrictToFirstOrder: command.restrictToFirstOrder,
      }),
      minOrderValue: command.minOrderValue
        ? Money.fromCents(command.minOrderValue, command.currency ?? 'EGP')
        : undefined,
      createdBy: command.createdBy,
    });

    await this.promoCodeRepository.save(promoCode);
    return promoCode;
  }
}

