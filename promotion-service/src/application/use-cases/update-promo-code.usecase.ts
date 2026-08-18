import { Injectable } from '@nestjs/common';

import { PromoCodeId } from '@promotion/domain/value-objects/promo-code-id.vo';

import { IPromoCodeRepository } from '../../domain/contracts/promo-code.repository.interface';
import { PromoCodeNotFoundException } from '../../domain/exceptions/promotion.exceptions';
import { UsageLimits, ValidityWindow } from '../../domain/value-objects';
import { UpdatePromoCodeCommand } from '../commands/update-promo-code.command';

@Injectable()
export class UpdatePromoCodeUseCase {
  constructor(private readonly promoCodeRepository: IPromoCodeRepository) {}

  async execute(command: UpdatePromoCodeCommand): Promise<void> {
    const promoCode = await this.promoCodeRepository.findById(PromoCodeId.fromString(command.id as any));
    if (!promoCode) {
      throw new PromoCodeNotFoundException({ id: command.id });
    }

    const props = promoCode.toObject();

    // Mutate internal props if allowed (adding update method to PromoCode aggregate if needed)
    // For simplicity, I'll update the rehydrated props and save.
    // In a real DDD system, I'd have explicit domain methods.

    // Actually, I'll add an update method to PromoCode aggregate.

    const newUsageLimits =
      command.maxUsesTotal !== undefined || command.maxUsesPerCustomer !== undefined
        ? UsageLimits.rehydrate(
            command.maxUsesTotal ?? props.usageLimits.maxTotal,
            command.maxUsesPerCustomer ?? props.usageLimits.maxPerCustomer,
            props.usageLimits.currentCount,
          )
        : props.usageLimits;

    const newValidity = command.validUntil
      ? ValidityWindow.create(props.validity.validFrom, command.validUntil)
      : props.validity;

    promoCode.update({
      usageLimits: newUsageLimits,
      validity: newValidity,
      isActive: command.isActive,
      updatedBy: command.updatedBy,
    });

    await this.promoCodeRepository.save(promoCode);
  }
}


