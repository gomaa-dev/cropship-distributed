import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';
import { SubscriptionPlanId } from '@supplier/domain/value-objects/subscription-plan-id.vo';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { CustomerType } from '@shared/domain/enums';

export interface CustomerBasicInfoDto {
  id: string;
  userId: string;
  type: CustomerType;
  loyaltyPoints: number;
  email?: string;
  name?: string;
}

export interface SubscriptionPlanInfoDto {
  planId: number;
  planName: string;
  price: bigint;
  interval: string;
  status: string;
  currentPeriodEnd: Date;
}

export abstract class IAdminCustomerGateway {
  abstract getCustomerById(customerId: CustomerId): Promise<CustomerBasicInfoDto | null>;

  abstract getActiveSubscription(customerId: CustomerId): Promise<SubscriptionPlanInfoDto | null>;

  abstract awardLoyaltyPoints(
    actorId: UserId,
    customerId: CustomerId,
    points: number,
    reason: string,
    orderId?: string,
  ): Promise<void>;

  abstract deductLoyaltyPoints(
    actorId: UserId,
    customerId: CustomerId,
    points: number,
    reason: string,
  ): Promise<void>;

  abstract changeSubscriptionPlan(
    actorId: UserId,
    customerId: CustomerId,
    newPlanId: SubscriptionPlanId,
  ): Promise<void>;

  abstract cancelSubscription(
    actorId: UserId,
    customerId: CustomerId,
    reason?: string,
  ): Promise<void>;

  abstract changeCustomerType(
    actorId: UserId,
    customerId: CustomerId,
    newType: CustomerType,
  ): Promise<void>;
}
