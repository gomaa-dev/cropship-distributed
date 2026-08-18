import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { IPromoCodeRepository } from '../../domain/contracts/promo-code.repository.interface';
import { PROMO_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { PromoCode } from '../../domain/aggregates/promo-code.aggregate';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CreatePromoCodeUseCase {
  constructor(
    @Inject(PROMO_REPO_TOKEN) private readonly repo: IPromoCodeRepository,
  ) {}

  async execute(dto: { code: string; discountType: string; discountValue: number; campaignId?: string; maxRedemptions?: number }) {
    const promo = new PromoCode({
      id: uuidv4(),
      code: dto.code.toUpperCase(),
      discountType: dto.discountType,
      discountValue: dto.discountValue,
      campaignId: dto.campaignId,
      maxRedemptions: dto.maxRedemptions || 100,
      currentRedemptions: 0,
      isActive: true,
      createdAt: new Date(),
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
    const promo = await this.repo.findById(dto.id as any);
    if (!promo) throw new NotFoundException('Promo code not found');
    if (dto.discountValue !== undefined) (promo as any).discountValue = dto.discountValue;
    if (dto.maxRedemptions !== undefined) (promo as any).maxRedemptions = dto.maxRedemptions;
    await this.repo.save(promo);
    return promo;
  }
}

@Injectable()
export class DeactivatePromoCodeUseCase {
  constructor(
    @Inject(PROMO_REPO_TOKEN) private readonly repo: IPromoCodeRepository,
  ) {}

  async execute(id: string) {
    const promo = await this.repo.findById(id);
    if (!promo) throw new NotFoundException('Promo code not found');
    promo.deactivate();
    (promo as any).isActive = false;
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
    const promo = await this.repo.findByCode(code.toUpperCase());
    if (!promo || !(promo as any).isActive) {
      return { valid: false, reason: 'Invalid or inactive promo code' };
    }
    promo.validate();
    return { valid: true, promo };
  }
}

@Injectable()
export class RedeemPromoCodeUseCase {
  constructor(
    @Inject(PROMO_REPO_TOKEN) private readonly repo: IPromoCodeRepository,
  ) {}

  async execute(code: string) {
    const promo = await this.repo.findByCode(code.toUpperCase());
    if (!promo || !(promo as any).isActive) {
      throw new NotFoundException('Promo code not found or inactive');
    }
    promo.redeem();
    (promo as any).currentRedemptions = ((promo as any).currentRedemptions || 0) + 1;
    await this.repo.save(promo);
    return promo;
  }
}


