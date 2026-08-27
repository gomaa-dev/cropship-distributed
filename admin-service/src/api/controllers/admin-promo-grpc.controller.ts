import { Controller, Inject } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { CreateCampaignDto, CreatePromoCodeDto } from '@shared/dtos/admin/admin-promo.dtos';
import { IAdminPromoQueryService } from '../../application/queries/admin-promo-query.service';
import { AdminPromoUseCase } from '../../application/use-cases/management/admin-promo.use-case';

export interface AdminPromoPaginationPayload {
  page?: number;
  limit?: number;
}

export interface AdminPromoIdPayload {
  id: string;
  adminId?: string;
}

@Controller()
export class AdminPromoGrpcController {
  constructor(
    private readonly adminPromoUseCase: AdminPromoUseCase,
    @Inject(IAdminPromoQueryService)
    private readonly promoQueryService: IAdminPromoQueryService,
  ) {}

  @GrpcMethod('AdminService', 'AdminPromoGetCampaigns')
  async getCampaigns(data: AdminPromoPaginationPayload) {
    return this.promoQueryService.getCampaigns({ page: data?.page, limit: data?.limit });
  }

  @GrpcMethod('AdminService', 'AdminPromoCreateCampaign')
  async createCampaign(data: CreateCampaignDto & { adminId?: string }) {
    const adminId = data.adminId || 'system';
    const id = await this.adminPromoUseCase.createCampaign({
      name: data.name,
      description: data.description,
      targetSegment: data.targetSegment ?? [],
      targetCountries: [],
      targetCustomerTypes: [],
      totalBudget: BigInt(data.totalBudget),
      maxRedemptions: data.maxRedemptions,
      startsAt: new Date(data.startDate),
      endsAt: new Date(data.endDate),
      createdBy: adminId,
    });

    return { success: true, id };
  }

  @GrpcMethod('AdminService', 'AdminPromoPublishCampaign')
  async publishCampaign(data: AdminPromoIdPayload) {
    const adminId = data.adminId || 'system';
    await this.adminPromoUseCase.publishCampaign(data.id, adminId);
    return { success: true, message: 'Campaign published' };
  }

  @GrpcMethod('AdminService', 'AdminPromoPauseCampaign')
  async pauseCampaign(data: { id: string }) {
    await this.adminPromoUseCase.pauseCampaign(data.id);
    return { success: true, message: 'Campaign paused' };
  }

  @GrpcMethod('AdminService', 'AdminPromoGetPromoCodes')
  async getPromoCodes(data: AdminPromoPaginationPayload) {
    return this.promoQueryService.getPromoCodes({ page: data?.page, limit: data?.limit });
  }

  @GrpcMethod('AdminService', 'AdminPromoCreatePromoCode')
  async createPromoCode(data: CreatePromoCodeDto & { adminId?: string }) {
    const adminId = data.adminId || 'system';
    const id = await this.adminPromoUseCase.createPromoCode({
      code: data.code,
      discountType: data.discountType,
      discountValue: BigInt(data.discountValue),
      maxDiscountAmount: data.maxDiscountAmount ? BigInt(data.maxDiscountAmount) : undefined,
      minOrderValue: data.minOrderValue ? BigInt(data.minOrderValue) : undefined,
      maxUsesTotal: data.usageLimitTotal,
      maxUsesPerCustomer: data.usageLimitPerCustomer,
      validFrom: new Date(data.startDate),
      validUntil: new Date(data.endDate),
      campaignId: data.campaignId,
      createdBy: adminId,
    });

    return { success: true, id };
  }

  @GrpcMethod('AdminService', 'AdminPromoDeactivatePromoCode')
  async deactivatePromoCode(data: AdminPromoIdPayload) {
    const adminId = data.adminId || 'system';
    await this.adminPromoUseCase.deactivatePromoCode(data.id, adminId);
    return { success: true, message: 'Promo code deactivated' };
  }
}
