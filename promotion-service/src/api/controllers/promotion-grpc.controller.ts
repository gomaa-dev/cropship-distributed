// @ts-nocheck
import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';

@Controller()
export class PromotionGrpcController {
  @GrpcMethod('PromotionService', 'CreateCampaign')
  createCampaign(data: any) {}

  @GrpcMethod('PromotionService', 'UpdateCampaign')
  updateCampaign(data: any) {}

  @GrpcMethod('PromotionService', 'PublishCampaign')
  publishCampaign(data: any) {}

  @GrpcMethod('PromotionService', 'PauseCampaign')
  pauseCampaign(data: any) {}

  @GrpcMethod('PromotionService', 'ResumeCampaign')
  resumeCampaign(data: any) {}

  @GrpcMethod('PromotionService', 'CancelCampaign')
  cancelCampaign(data: any) {}

  @GrpcMethod('PromotionService', 'CreatePromoCode')
  createPromoCode(data: any) {}

  @GrpcMethod('PromotionService', 'UpdatePromoCode')
  updatePromoCode(data: any) {}

  @GrpcMethod('PromotionService', 'DeactivatePromoCode')
  deactivatePromoCode(data: any) {}

  @GrpcMethod('PromotionService', 'ValidatePromoCode')
  validatePromoCode(data: any) {}

  @GrpcMethod('PromotionService', 'RedeemPromoCode')
  redeemPromoCode(data: any) {}

  @GrpcMethod('PromotionService', 'CreateAdCarousel')
  createAdCarousel(data: any) {}

  @GrpcMethod('PromotionService', 'UpdateAdCarousel')
  updateAdCarousel(data: any) {}

  @GrpcMethod('PromotionService', 'GetActiveAdCarousels')
  getActiveAdCarousels(data: any) {}
}
