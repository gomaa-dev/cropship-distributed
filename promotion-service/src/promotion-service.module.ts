import { Module } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { PromotionGrpcController } from './api/controllers/promotion-grpc.controller';

import { CampaignRepository } from './infrastructure/persistence/repositories/campaign.repository';
import { PromoCodeRepository } from './infrastructure/persistence/repositories/promo-code.repository';
import { AdCarouselRepository } from './infrastructure/persistence/repositories/ad-carousel.repository';


import { PromotionQueryService } from './application/queries/promotion-query.service';

import {
  CAMPAIGN_REPO_TOKEN,
  PROMO_REPO_TOKEN,
  CAROUSEL_REPO_TOKEN,
} from './domain/contracts/repository-tokens';

@Module({
  imports: [],
  controllers: [PromotionGrpcController],
  providers: [
    PrismaService,
    PromotionQueryService,
    { provide: CAMPAIGN_REPO_TOKEN, useClass: CampaignRepository },
    { provide: 'ICampaignRepository', useClass: CampaignRepository },
    { provide: PROMO_REPO_TOKEN, useClass: PromoCodeRepository },
    { provide: 'IPromoCodeRepository', useClass: PromoCodeRepository },
    { provide: CAROUSEL_REPO_TOKEN, useClass: AdCarouselRepository },
    { provide: 'IAdCarouselRepository', useClass: AdCarouselRepository },
  ],
})
export class PromotionServiceModule {}

