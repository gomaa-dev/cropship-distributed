import { Module } from '@nestjs/common';
import { PrismaService } from './shared/prisma/prisma.service';
import { PromotionGrpcController } from './api/controllers/promotion-grpc.controller';

import { CampaignRepository } from './infrastructure/persistence/repositories/campaign.repository';
import { PromoCodeRepository } from './infrastructure/persistence/repositories/promo-code.repository';
import { CarouselRepository } from './infrastructure/persistence/repositories/carousel.repository';

import { CampaignReadRepository } from './infrastructure/persistence/repositories/campaign-read.repository';
import { PromoCodeReadRepository } from './infrastructure/persistence/repositories/promo-code-read.repository';
import { CarouselReadRepository } from './infrastructure/persistence/repositories/carousel-read.repository';

import { PromotionQueryService } from './application/queries/promotion-query.service';

import {
  CAMPAIGN_READ_REPO_TOKEN,
  PROMO_READ_REPO_TOKEN,
  CAROUSEL_READ_REPO_TOKEN,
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
    { provide: CAROUSEL_REPO_TOKEN, useClass: CarouselRepository },
    { provide: 'ICarouselRepository', useClass: CarouselRepository },
    { provide: CAMPAIGN_READ_REPO_TOKEN, useClass: CampaignReadRepository },
    { provide: PROMO_READ_REPO_TOKEN, useClass: PromoCodeReadRepository },
    { provide: CAROUSEL_READ_REPO_TOKEN, useClass: CarouselReadRepository },
  ],
})
export class PromotionServiceModule {}
