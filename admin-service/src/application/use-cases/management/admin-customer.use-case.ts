import { Injectable, Inject } from '@nestjs/common';
import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';
import { SubscriptionPlanId } from '@supplier/domain/value-objects/subscription-plan-id.vo';
import { UserId } from '@user/domain/value-objects/user-id.vo';

import { IAdminCustomerGateway } from '../../contracts/admin-customer.gateway.interface';
import {
  IAdminCustomerQueryService,
  LoyaltyTransactionDto,
  CustomerAnalyticsDto,
  CustomerOrderDto,
  CustomerSpendingPatternDto,
  CustomerAddressDto,
} from '../../queries/admin-customer-query.service';
import {
  AwardLoyaltyPointsCommand,
  DeductLoyaltyPointsCommand,
  ChangeSubscriptionCommand,
  CancelSubscriptionCommand,
  ChangeCustomerTypeCommand,
} from '../../commands/management/admin-customer.commands';

@Injectable()
export class AdminCustomerUseCase {
  constructor(
    @Inject(IAdminCustomerGateway)
    private readonly customerGateway: IAdminCustomerGateway,
    @Inject(IAdminCustomerQueryService)
    private readonly customerQueryService: IAdminCustomerQueryService,
  ) {}

  async awardLoyaltyPoints(
    adminUserId: string,
    command: AwardLoyaltyPointsCommand,
  ): Promise<void> {
    await this.customerGateway.awardLoyaltyPoints(
      UserId.fromString(adminUserId),
      CustomerId.fromString(command.customerId),
      command.points,
      command.reason,
      command.orderId,
    );
  }

  async deductLoyaltyPoints(
    adminUserId: string,
    command: DeductLoyaltyPointsCommand,
  ): Promise<void> {
    await this.customerGateway.deductLoyaltyPoints(
      UserId.fromString(adminUserId),
      CustomerId.fromString(command.customerId),
      command.points,
      command.reason,
    );
  }

  async getLoyaltyHistory(customerId: string): Promise<LoyaltyTransactionDto[]> {
    return this.customerQueryService.getLoyaltyHistory(CustomerId.fromString(customerId));
  }

  async changeSubscriptionPlan(
    adminUserId: string,
    command: ChangeSubscriptionCommand,
  ): Promise<void> {
    await this.customerGateway.changeSubscriptionPlan(
      UserId.fromString(adminUserId),
      CustomerId.fromString(command.customerId),
      SubscriptionPlanId.fromNumber(command.newPlanId),
    );
  }

  async cancelSubscription(
    adminUserId: string,
    command: CancelSubscriptionCommand,
  ): Promise<void> {
    await this.customerGateway.cancelSubscription(
      UserId.fromString(adminUserId),
      CustomerId.fromString(command.customerId),
      command.reason,
    );
  }

  async changeCustomerType(
    adminUserId: string,
    command: ChangeCustomerTypeCommand,
  ): Promise<void> {
    await this.customerGateway.changeCustomerType(
      UserId.fromString(adminUserId),
      CustomerId.fromString(command.customerId),
      command.type,
    );
  }

  async getAnalytics(customerId: string): Promise<CustomerAnalyticsDto> {
    return this.customerQueryService.getCustomerAnalytics(CustomerId.fromString(customerId));
  }

  async getOrders(customerId: string): Promise<CustomerOrderDto[]> {
    return this.customerQueryService.getCustomerOrders(CustomerId.fromString(customerId));
  }

  async getSpendingPattern(customerId: string): Promise<CustomerSpendingPatternDto | null> {
    return this.customerQueryService.getSpendingPattern(CustomerId.fromString(customerId));
  }

  async getAddresses(customerId: string): Promise<CustomerAddressDto[]> {
    return this.customerQueryService.getAddresses(CustomerId.fromString(customerId));
  }
}

