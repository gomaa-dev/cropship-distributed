import { Injectable } from '@nestjs/common';

import { DiscountType } from '@shared/domain/enums';
import { Money } from '@shared/domain/value-object/money.vo';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import { IPromoCodeRepository } from '../../domain/contracts/promo-code.repository.interface';
import { IPromoUsageRepository } from '../../domain/contracts/promo-usage.repository.interface';
import {
  CustomerNotEligibleForPromoException,
  CustomerUsageLimitExceededException,
  MinimumOrderValueNotMetException,
  PromoCodeExhaustedException,
  PromoCodeExpiredException,
  PromoCodeNotActiveException,
  PromoCodeNotFoundException,
  PromoNotStackableException,
} from '../../domain/exceptions/promotion.exceptions';
import { PromoCodeValue } from '../../domain/value-objects';
import { PromoRateLimitService } from '../../infra/services/promo-rate-limit.service';
import { ValidatePromoCommand } from '../commands/validate-promo.command';

export interface PromoValidationResult {
  isValid: boolean;
  promoCodeId?: string;
  code: string;
  discountType?: string;
  discountValue?: bigint;
  discountApplied?: bigint;
  maxDiscountAmount?: bigint | null;
  orderTotalBefore?: bigint;
  orderTotalAfter?: bigint;
  deliveryFee?: bigint;
  currency?: string;
  expiresAt?: Date;
  reason?: string;
}

@Injectable()
export class ValidatePromoCodeUseCase {
  constructor(
    private readonly promoCodeRepository: IPromoCodeRepository,
    private readonly usageRepository: IPromoUsageRepository,
    private readonly rateLimitService: PromoRateLimitService,
  ) {}

  async execute(command: ValidatePromoCommand): Promise<PromoValidationResult> {
    try {
      // 1. Rate Limiting
      await this.rateLimitService.checkRateLimit(command.customerId);

      // 2. Find Promo Code
      const promoCode = await this.promoCodeRepository.findByCode(
        PromoCodeValue.fromString(command.code),
      );
      if (!promoCode) {
        return {
          isValid: false,
          code: command.code,
          reason: 'INACTIVE', // Mapping not found to inactive for security/UX
        };
      }

      // 4. Get Customer Usage Count for this code
      const customerUsageCount = await this.usageRepository.countByCustomerId(
        promoCode.id,
        UserId.fromString(command.customerId),
      );

      // 5. Domain Validation
      const orderTotal = Money.fromCents(command.orderTotal, command.currency);
      const now = new Date();
      promoCode.validateForOrder({
        orderTotal,
        customerId: command.customerId,
        customerUsageCount,
        isFirstOrder: command.isFirstOrder,
        now,
      });

      // 6. Calculate Discount
      const deliveryFeeMoney = Money.fromCents(command.deliveryFee, command.currency);
      const discountAmount = promoCode.calculateDiscount(orderTotal, deliveryFeeMoney);

      // 7. Calculate Order After
      const orderTotalAfter = orderTotal.subtract(discountAmount);

      // 8. Delivery Fee logic
      const isFreeShipping = promoCode.discount.type === DiscountType.FREE_SHIPPING;
      const deliveryFee = isFreeShipping ? 0n : command.deliveryFee;

      return {
        isValid: true,
        promoCodeId: promoCode.id.value,
        code: promoCode.code.value,
        discountType: promoCode.discount.type,
        discountValue: BigInt(promoCode.discount.value),
        discountApplied: discountAmount.cents,
        maxDiscountAmount: promoCode.discount.maxAmount?.cents ?? null,
        orderTotalBefore: orderTotal.cents,
        orderTotalAfter: orderTotalAfter.cents,
        deliveryFee,
        currency: promoCode.discount.currency,
        expiresAt: promoCode.validity.validUntil,
      };
    } catch (error) {
      if (error instanceof PromoCodeExpiredException) {
        return { isValid: false, code: command.code, reason: 'EXPIRED' };
      }
      if (error instanceof PromoCodeExhaustedException) {
        return { isValid: false, code: command.code, reason: 'USAGE_LIMIT_REACHED' };
      }
      if (error instanceof MinimumOrderValueNotMetException) {
        return { isValid: false, code: command.code, reason: 'MIN_ORDER_NOT_MET' };
      }
      if (error instanceof CustomerNotEligibleForPromoException) {
        return { isValid: false, code: command.code, reason: 'NOT_ELIGIBLE' };
      }
      if (error instanceof CustomerUsageLimitExceededException) {
        return { isValid: false, code: command.code, reason: 'ALREADY_USED' };
      }
      if (error instanceof PromoCodeNotActiveException) {
        return { isValid: false, code: command.code, reason: 'INACTIVE' };
      }
      if (error instanceof PromoCodeNotFoundException) {
        return { isValid: false, code: command.code, reason: 'INACTIVE' };
      }
      throw error; // Rethrow others (e.g. RateLimitExceededException)
    }
  }
}

