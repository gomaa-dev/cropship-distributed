import { CustomerType } from '@shared/domain/enums';

export interface AwardLoyaltyPointsCommand {
  readonly customerId: string;
  readonly points: number;
  readonly reason: string;
  readonly orderId?: string;
}

export interface DeductLoyaltyPointsCommand {
  readonly customerId: string;
  readonly points: number;
  readonly reason: string;
}

export interface ChangeSubscriptionCommand {
  readonly customerId: string;
  readonly newPlanId: number;
}

export interface CancelSubscriptionCommand {
  readonly customerId: string;
  readonly reason?: string;
}

export interface ChangeCustomerTypeCommand {
  readonly customerId: string;
  readonly type: CustomerType;
}
