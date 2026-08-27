import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { CampaignDtoMapper } from '../../application/mappers/campaign-dto.mapper';
import { PromotionQueryService } from '../../application/queries/promotion-query.service';
import { CancelCampaignUseCase } from '../../application/use-cases/cancel-campaign.usecase';
import { CreateCampaignUseCase } from '../../application/use-cases/create-campaign.usecase';
import { PauseCampaignUseCase } from '../../application/use-cases/pause-campaign.usecase';
import { PublishCampaignUseCase } from '../../application/use-cases/publish-campaign.usecase';
import { ResumeCampaignUseCase } from '../../application/use-cases/resume-campaign.usecase';
import { UpdateCampaignUseCase } from '../../application/use-cases/update-campaign.usecase';
import { CampaignListQueryDto } from '@shared/dtos/promotion/requests/campaign-list.query.dto';
import { CreateCampaignDto } from '@shared/dtos/promotion/requests/create-campaign.dto';
import { UpdateCampaignDto } from '@shared/dtos/promotion/requests/update-campaign.dto';

export interface CampaignIdPayload {
  id: string;
  adminId?: string;
}

@Controller()
export class CampaignGrpcController {
  constructor(
    private readonly createUseCase: CreateCampaignUseCase,
    private readonly updateUseCase: UpdateCampaignUseCase,
    private readonly publishUseCase: PublishCampaignUseCase,
    private readonly pauseUseCase: PauseCampaignUseCase,
    private readonly resumeUseCase: ResumeCampaignUseCase,
    private readonly cancelUseCase: CancelCampaignUseCase,
    private readonly queryService: PromotionQueryService,
  ) {}

  @GrpcMethod('PromotionService', 'CampaignList')
  async list(data: CampaignListQueryDto) {
    return this.queryService.listCampaigns(data?.page, data?.limit);
  }

  @GrpcMethod('PromotionService', 'CampaignGetById')
  async getById(data: { id: string }) {
    return this.queryService.getCampaignById(data.id);
  }

  @GrpcMethod('PromotionService', 'CampaignGetAnalytics')
  async getAnalytics(data: { id: string }) {
    return this.queryService.getCampaignAnalytics(data.id);
  }

  @GrpcMethod('PromotionService', 'CampaignCreate')
  async create(data: CreateCampaignDto & { adminId?: string }) {
    const campaign = await this.createUseCase.execute({
      ...data,
      targetSegment: data.targetSegment ?? [],
      targetCountries: data.targetCountries ?? [],
      targetCustomerTypes: data.targetCustomerTypes ?? [],
      totalBudget: data.totalBudget ? BigInt(data.totalBudget) : undefined,
      startsAt: new Date(data.startsAt),
      endsAt: new Date(data.endsAt),
      createdBy: data.adminId || 'system',
    } as any);
    return CampaignDtoMapper.toResponse(campaign);
  }

  @GrpcMethod('PromotionService', 'CampaignUpdate')
  async update(data: UpdateCampaignDto & CampaignIdPayload) {
    await this.updateUseCase.execute({
      ...data,
      id: data.id,
      totalBudget: data.totalBudget ? BigInt(data.totalBudget) : undefined,
      startsAt: data.startsAt ? new Date(data.startsAt) : undefined,
      endsAt: data.endsAt ? new Date(data.endsAt) : undefined,
      updatedBy: data.adminId || 'system',
    } as any);
    return { message: 'Campaign updated successfully' };
  }

  @GrpcMethod('PromotionService', 'CampaignPublish')
  async publish(data: CampaignIdPayload) {
    await this.publishUseCase.execute({ id: data.id, adminId: data.adminId || 'system' });
    return { message: 'Campaign published successfully' };
  }

  @GrpcMethod('PromotionService', 'CampaignPause')
  async pause(data: { id: string }) {
    await this.pauseUseCase.execute(data.id);
    return { message: 'Campaign paused successfully' };
  }

  @GrpcMethod('PromotionService', 'CampaignResume')
  async resume(data: { id: string }) {
    await this.resumeUseCase.execute(data.id);
    return { message: 'Campaign resumed successfully' };
  }

  @GrpcMethod('PromotionService', 'CampaignCancel')
  async cancel(data: CampaignIdPayload) {
    await this.cancelUseCase.execute(data.id, data.adminId || 'system');
    return { message: 'Campaign cancelled successfully' };
  }
}
