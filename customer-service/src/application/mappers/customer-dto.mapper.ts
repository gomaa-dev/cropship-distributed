import { CustomerListDto } from '../../domain/contracts/customer-read-repository.interface';
import { Customer } from '../../domain/aggregates/customer/customer.aggregate';
import { PrismaCustomerListSchema } from '../../infrastructure/persistence/mappers/customer/customer-read.mapper';
import {
  ActiveSubscriptionDtoMapper,
  ActiveSubscriptionPublicDto,
} from './active-subscription-dto.mapper';

export interface CustomerPublicDto {
  id: string;
  type: string;
  loyaltyPoints: number;
  hasSubscription: boolean;
  subscription: ActiveSubscriptionPublicDto | null;
  daysUntilRenewal: number | null;
  isInTrialPeriod: boolean;
  daysRemainingInTrial: number | null;
  addressCount: number;
  hasDefaultAddress: boolean;
}
export class CustomerDtoMapper {
  /**
   * For Admin Lists / Search Results
   * Maps raw database results (Read Model) directly to a DTO.
   */
  static toListDto(data: unknown): CustomerListDto {
    const raw = PrismaCustomerListSchema.parse(data);

    return {
      id: raw.id,
      userId: raw.userId,
      type: raw.type,
      name: raw.userId,
      email: '',
      loyaltyPoints: raw.loyaltyPoints,
      hasActiveSubscription: !!raw.ActiveSubscriptionEntity,
      // FIX: Added optional chaining to prevent crashes for non-subscribers
      subscriptionPlanName: raw.ActiveSubscriptionEntity?.SubscriptionPlanEntity?.name ?? 'Free',
      totalOrders: 0,
      totalSpent: 0,
      lastOrderDate: undefined,
      createdAt: raw.createdAt,
    };
  }

  /**
   * For Public API / Frontend
   * Maps a rich Domain Aggregate to a minimized, safe Public DTO.
   */
  static toPublic(customer: Customer): CustomerPublicDto {
    // Correct: Accessing the getter property, not calling a method
    const sub = customer.activeSubscription;

    return {
      id: customer.id.toString(),
      type: customer.type,
      loyaltyPoints: customer.loyaltyPoints.points,
      hasSubscription: customer.hasSubscription,
      subscription: sub ? ActiveSubscriptionDtoMapper.toPublic(sub) : null,
      daysUntilRenewal: customer.daysUntilRenewal,
      isInTrialPeriod: customer.isInTrialPeriod,
      daysRemainingInTrial: customer.daysRemainingInTrial,
      addressCount: customer.addresses.length,
      hasDefaultAddress: customer.hasDefaultAddress,
    };
  }
}
