import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import {
  AwardLoyaltyPointsDto,
  DeductLoyaltyPointsDto,
  ChangeSubscriptionDto,
  ChangeCustomerTypeDto,
  CancelSubscriptionDto,
} from '@shared/dtos/admin/admin-customer.dtos';
import { AdminCustomerUseCase } from '../../application/use-cases/management/admin-customer.use-case';

export interface AdminCustomerTargetPayload {
  id: string;
  adminUserId?: string;
}

@Controller()
export class AdminCustomerGrpcController {
  constructor(
    private readonly adminCustomerUseCase: AdminCustomerUseCase,
  ) {}

  @GrpcMethod('AdminService', 'AdminCustomerAwardLoyaltyPoints')
  async awardLoyaltyPoints(data: AwardLoyaltyPointsDto & AdminCustomerTargetPayload) {
    const adminUserId = data.adminUserId || 'system';
    await this.adminCustomerUseCase.awardLoyaltyPoints(
      adminUserId,
      {
        customerId: data.id,
        points: data.points,
        reason: data.reason,
        orderId: data.orderId,
      },
    );
    return { success: true, message: 'Loyalty points awarded' };
  }

  @GrpcMethod('AdminService', 'AdminCustomerDeductLoyaltyPoints')
  async deductLoyaltyPoints(data: DeductLoyaltyPointsDto & AdminCustomerTargetPayload) {
    const adminUserId = data.adminUserId || 'system';
    await this.adminCustomerUseCase.deductLoyaltyPoints(
      adminUserId,
      {
        customerId: data.id,
        points: data.points,
        reason: data.reason,
      },
    );
    return { success: true, message: 'Loyalty points deducted' };
  }

  @GrpcMethod('AdminService', 'AdminCustomerGetLoyaltyHistory')
  async getLoyaltyHistory(data: { id: string }) {
    return this.adminCustomerUseCase.getLoyaltyHistory(data.id);
  }

  @GrpcMethod('AdminService', 'AdminCustomerChangeSubscription')
  async changeSubscription(data: ChangeSubscriptionDto & AdminCustomerTargetPayload) {
    const adminUserId = data.adminUserId || 'system';
    await this.adminCustomerUseCase.changeSubscriptionPlan(
      adminUserId,
      {
        customerId: data.id,
        newPlanId: data.newPlanId,
        effectiveImmediately: data.effectiveImmediately,
        reason: data.reason,
      },
    );
    return { success: true, message: 'Subscription plan changed' };
  }

  @GrpcMethod('AdminService', 'AdminCustomerCancelSubscription')
  async cancelSubscription(data: CancelSubscriptionDto & AdminCustomerTargetPayload) {
    const adminUserId = data.adminUserId || 'system';
    await this.adminCustomerUseCase.cancelSubscription(
      adminUserId,
      {
        customerId: data.id,
        immediate: data.immediate,
        reason: data.reason,
      },
    );
  }

  @GrpcMethod('AdminService', 'AdminCustomerChangeCustomerType')
  async changeCustomerType(data: ChangeCustomerTypeDto & AdminCustomerTargetPayload) {
    const adminUserId = data.adminUserId || 'system';
    await this.adminCustomerUseCase.changeCustomerType(
      adminUserId,
      {
        customerId: data.id,
        newType: data.newType,
        reason: data.reason,
      },
    );
    return { success: true, message: 'Customer type changed' };
  }

  @GrpcMethod('AdminService', 'AdminCustomerGetAnalytics')
  async getAnalytics(data: { id: string }) {
    return this.adminCustomerUseCase.getAnalytics(data.id);
  }

  @GrpcMethod('AdminService', 'AdminCustomerGetOrders')
  async getOrders(data: { id: string }) {
    return this.adminCustomerUseCase.getOrders(data.id);
  }

  @GrpcMethod('AdminService', 'AdminCustomerGetSpendingPattern')
  async getSpendingPattern(data: { id: string }) {
    return this.adminCustomerUseCase.getSpendingPattern(data.id);
  }

  @GrpcMethod('AdminService', 'AdminCustomerGetAddresses')
  async getAddresses(data: { id: string }) {
    return this.adminCustomerUseCase.getAddresses(data.id);
  }
}