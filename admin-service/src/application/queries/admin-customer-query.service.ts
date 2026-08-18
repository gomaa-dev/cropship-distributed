import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';

export interface LoyaltyTransactionDto {
  id: string;
  type: 'AWARDED' | 'REDEEMED';
  points: number;
  reason: string;
  orderId?: string;
  balanceAfter: number;
  createdAt: Date;
}

export interface CustomerAnalyticsDto {
  totalOrders: number;
  totalSpent: number;
  averageOrderValue: number;
  lastOrderDate?: Date;
  loyaltyPoints: number;
  loyaltyTier: 'bronze' | 'silver' | 'gold' | 'platinum';
  subscriptionStatus: string | null;
  subscriptionPlanName?: string;
  customerSince: Date;
  addressesCount: number;
}

export interface CustomerOrderDto {
  id: string;
  status: string;
  total: number;
  createdAt: Date;
  deliveredAt?: Date;
}

export interface CustomerSpendingPatternDto {
  averageAmount: number;
  transactionCount: number;
  lastUpdatedAt: Date;
}

export interface CustomerAddressDto {
  id: string;
  street: string;
  buildingNo?: string | null;
  floor?: string | null;
  landmark?: string | null;
  city: string;
  state?: string | null;
  country: string;
  postalCode?: string | null;
  isDefault: boolean;
}

export abstract class IAdminCustomerQueryService {
  abstract getLoyaltyHistory(customerId: CustomerId): Promise<LoyaltyTransactionDto[]>;

  abstract getCustomerAnalytics(customerId: CustomerId): Promise<CustomerAnalyticsDto>;

  abstract getCustomerOrders(customerId: CustomerId): Promise<CustomerOrderDto[]>;

  abstract getSpendingPattern(customerId: CustomerId): Promise<CustomerSpendingPatternDto | null>;

  abstract getAddresses(customerId: CustomerId): Promise<CustomerAddressDto[]>;
}