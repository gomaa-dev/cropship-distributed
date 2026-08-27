import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { PromoCodeDtoMapper } from '../../application/mappers/promo-code-dto.mapper';
import { ValidatePromoCodeUseCase } from '../../application/use-cases/validate-promo-code.usecase';
import { ValidatePromoDto } from '@shared/dtos/promotion/requests/validate-promo.dto';

@Controller()
export class CheckoutPromoGrpcController {
  constructor(private readonly validateUseCase: ValidatePromoCodeUseCase) {}

  @GrpcMethod('PromotionService', 'CheckoutPromoValidate')
  async validate(data: ValidatePromoDto & { customerId: string }) {
    const result = await this.validateUseCase.execute({
      code: data.code,
      customerId: data.customerId,
      cartTotal: data.cartTotal,
      items: data.items,
      shippingAddressId: data.shippingAddressId,
    } as any);
    return PromoCodeDtoMapper.toValidationResponse(result);
  }
}
