import { Injectable } from '@nestjs/common';

import { PromoCodeId } from '@promotion/domain/value-objects/promo-code-id.vo';

import { IPromoCodeRepository } from '../../domain/contracts/promo-code.repository.interface';
import { PromoCodeNotFoundException } from '../../domain/exceptions/promotion.exceptions';

@Injectable()
export class DeactivatePromoCodeUseCase {
  constructor(private readonly promoCodeRepository: IPromoCodeRepository) {}

  async execute(id: string, adminId: string): Promise<void> {
    const promoCode = await this.promoCodeRepository.findById(PromoCodeId.fromString(id));
    if (!promoCode) {
      throw new PromoCodeNotFoundException({ id });
    }

    promoCode.deactivate(adminId);

    await this.promoCodeRepository.save(promoCode);
  }
}

