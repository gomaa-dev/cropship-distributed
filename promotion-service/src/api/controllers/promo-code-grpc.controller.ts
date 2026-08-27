import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { PromoCodeDtoMapper } from '../../application/mappers/promo-code-dto.mapper';
import { PromotionQueryService } from '../../application/queries/promotion-query.service';
import { CreatePromoCodeUseCase } from '../../application/use-cases/create-promo-code.usecase';
import { DeactivatePromoCodeUseCase } from '../../application/use-cases/deactivate-promo-code.usecase';
import { UpdatePromoCodeUseCase } from '../../application/use-cases/update-promo-code.usecase';
import { PromoCodeListQueryDto } from '@shared/dtos/promotion/requests/promo-code-list.query.dto';
import { PromoHistoryQueryDto } from '@shared/dtos/promotion/requests/promo-history.query.dto';
import { CreatePromoCodeDto } from '@shared/dtos/promotion/requests/create-promo-code.dto';
import { UpdatePromoCodeDto } from '@shared/dtos/promotion/requests/update-promo-code.dto';

export interface PromoCodeIdPayload {
  id: string;
  adminId?: string;
}

@Controller()
export class PromoCodeGrpcController {
  constructor(
    private readonly createUseCase: CreatePromoCodeUseCase,
    private readonly updateUseCase: UpdatePromoCodeUseCase,
    private readonly deactivateUseCase: DeactivatePromoCodeUseCase,
    private readonly queryService: PromotionQueryService,
  ) {}

  @GrpcMethod('PromotionService', 'PromoCodeList')
  async list(data: PromoCodeListQueryDto) {
    return this.queryService.listPromoCodes(data.campaignId, data.page, data.limit);
  }

  @GrpcMethod('PromotionService', 'PromoCodeGetHistory')
  async getHistory(data: PromoHistoryQueryDto & { id: string }) {
    return this.queryService.getPromoUsageHistory(data.id, data.page, data.limit);
  }

  @GrpcMethod('PromotionService', 'PromoCodeCreate')
  async create(data: CreatePromoCodeDto & { adminId?: string }) {
    const promoCode = await this.createUseCase.execute({
      ...data,
      discountValue: BigInt(data.discountValue),
      maxDiscountAmount: data.maxDiscountAmount ? BigInt(data.maxDiscountAmount) : undefined,
      minOrderValue: data.minOrderValue ? BigInt(data.minOrderValue) : undefined,
      validFrom: new Date(data.validFrom),
      validUntil: new Date(data.validUntil),
      createdBy: data.adminId || 'system',
    } as any);
    return PromoCodeDtoMapper.toResponse(promoCode);
  }

  @GrpcMethod('PromotionService', 'PromoCodeUpdate')
  async update(data: UpdatePromoCodeDto & PromoCodeIdPayload) {
    await this.updateUseCase.execute({
      ...data,
      id: data.id,
      validUntil: data.validUntil ? new Date(data.validUntil) : undefined,
      updatedBy: data.adminId || 'system',
    } as any);
    return { message: 'Promo code updated successfully' };
  }

  @GrpcMethod('PromotionService', 'PromoCodeDeactivate')
  async deactivate(data: PromoCodeIdPayload) {
    await this.deactivateUseCase.execute(data.id, data.adminId || 'system');
    return { message: 'Promo code deactivated successfully' };
  }
}
