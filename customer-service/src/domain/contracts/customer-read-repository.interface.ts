// ================================================================
// READ REPOSITORY - Queries & Analytics (Returns DTOs)
// ================================================================
import { ListResult } from '@shared/common/utils/pagination/types/pagination.types';

import { CustomerSortField } from '../enums/customer-sort-fields.type';

/**
 * ICustomerReadRepository - For reading data without modification
 *
 * Purpose: Queries, reports, analytics, list views
 * Returns: DTOs, projections, statistics
 * Used by: Query Handlers, Report Generators, Dashboard Services
 *
 * Rule: Never returns full aggregates - returns optimized DTOs
 */
export abstract class ICustomerReadRepository {
  // ==================== SEARCH & FILTERING ====================

  abstract search(criteria: CustomerSearchCriteria): Promise<ListResult<CustomerListDto>>;
  abstract findByCriteria(criteria: CustomerFilterCriteria): Promise<ListResult<CustomerListDto>>;

  // ==================== SUBSCRIPTION ANALYTICS ====================

  abstract findAllWithActiveSubscription(
    page: number,
    limit: number,
  ): Promise<ListResult<CustomerListDto>>;
  abstract findInTrialPeriod(
    page: number,
    limit: number,
  ): Promise<ListResult<CustomerWithTrialDto>>;
  abstract getSubscriptionDistribution(
    page: number,
    limit: number,
  ): Promise<ListResult<SubscriptionDistribution>>;
  abstract countWithActiveSubscription(): Promise<number>;

  // ==================== LOYALTY ANALYTICS ====================

  abstract findByLoyaltyPointsRange(
    min: number,
    max: number,
    page: number,
    limit: number,
  ): Promise<ListResult<CustomerLoyaltyDto>>;
  abstract findTopByLoyaltyPoints(loyaltyLimit: number): Promise<ListResult<CustomerLoyaltyDto>>;
  abstract getTotalLoyaltyPointsDistributed(): Promise<number>;
  abstract getLoyaltyPointsDistribution(
    page: number,
    limit: number,
  ): Promise<ListResult<LoyaltyPointsDistribution>>;

  // ==================== GEOGRAPHIC QUERIES ====================

  abstract findByGeographicArea(
    centerLat: number,
    centerLng: number,
    radiusKm: number,
    page: number,
    limit: number,
  ): Promise<ListResult<CustomerWithAddressDto>>;

  abstract findByCountry(
    country: string,
    page: number,
    limit: number,
  ): Promise<ListResult<CustomerListDto>>;
  abstract findByCity(
    city: string,
    page: number,
    limit: number,
  ): Promise<ListResult<CustomerListDto>>;
  abstract findWithoutDefaultAddress(
    page: number,
    limit: number,
  ): Promise<ListResult<CustomerListDto>>;

  // ==================== ANALYTICS & STATISTICS ====================

  abstract getStatistics(): Promise<CustomerStatistics>;
  abstract getGrowthMetrics(startDate: Date, endDate: Date): Promise<CustomerGrowthMetrics>;
  abstract getChurnAnalysis(daysThreshold: number): Promise<ChurnAnalysis>;
  abstract getLTVDistribution(page: number, limit: number): Promise<ListResult<LTVDistribution>>;

  // ==================== COUNTS & LISTS ====================

  abstract count(): Promise<number>;
  abstract countByCriteria(criteria: CustomerFilterCriteria): Promise<number>;

  abstract getAdminList(
    page: number,
    limit: number,
    filters?: CustomerFilterCriteria,
  ): Promise<CustomerAdminListResult>;

  abstract getCampaignTargetList(
    criteria: CampaignTargetCriteria,
    page: number,
    limit: number,
  ): Promise<ListResult<CustomerCampaignDto>>;

  abstract findInactive(
    daysSinceLastOrder: number,
    page: number,
    limit: number,
  ): Promise<ListResult<CustomerListDto>>;
  abstract findNewCustomers(
    daysThreshold: number,
    page: number,
    limit: number,
  ): Promise<ListResult<CustomerListDto>>;
}

// ================================================================
// DTOs - Optimized for Read Operations (OUTPUTS)
// ================================================================

/**
 * CustomerListDto - Lightweight for list views
 */
export interface CustomerListDto {
  id: string;
  userId: string;
  type: string;
  name: string;
  email: string;
  loyaltyPoints: number;
  hasActiveSubscription: boolean;
  subscriptionPlanName?: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate?: Date;
  createdAt: Date;
}

/**
 * CustomerLoyaltyDto - For loyalty programs
 */
export interface CustomerLoyaltyDto {
  id: string;
  name: string;
  email: string;
  loyaltyPoints: number;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  totalSpent: number;
  joinDate: Date;
}

/**
 * CustomerWithAddressDto - For delivery/geographic queries
 */
export interface CustomerWithAddressDto {
  id: string;
  name: string;
  email: string;
  defaultAddress: {
    street: string;
    buildingNo: string | null;
    floor: string | null;
    landmark: string | null;
    notes: string | null;
    city: string;
    country: string;
    postalCode: string;
    latitude: number;
    longitude: number;
  } | null;
}

/**
 * CustomerWithTrialDto - For trial management
 */
export interface CustomerWithTrialDto {
  id: string;
  name: string;
  email: string;
  subscriptionPlanName: string;
  trialStartDate: Date;
  trialEndDate: Date;
  daysRemaining: number;
}

/**
 * CustomerCampaignDto - For marketing campaigns
 */
export interface CustomerCampaignDto {
  id: string;
  name: string;
  type: string;
  email: string;
  phoneNumber?: string;
  country: string;
  loyaltyPoints: number;
  hasActiveSubscription: boolean;
  lastOrderDate?: Date;
  tags: string[];
}

/**
 * SubscriptionDistribution - Subscription plan statistics
 */
export interface SubscriptionDistribution {
  planId: string;
  planName: string;
  count: number;
}

/**
 * LoyaltyPointsDistribution - Loyalty points histogram
 */
export interface LoyaltyPointsDistribution {
  range: string;
  count: number;
}

/**
 * LTVDistribution - Customer lifetime value distribution
 */
export interface LTVDistribution {
  range: string;
  count: number;
  avgValue: number;
}

/**
 * ChurnReason - Reason for customer churn
 */
export interface ChurnReason {
  reason: string;
  count: number;
  percentage: number;
}

/**
 * CustomerStatistics - Dashboard metrics
 */
export interface CustomerStatistics {
  totalCustomers: number;
  activeSubscriptions: number;
  totalLoyaltyPoints: number;
  averageLoyaltyPoints: number;
  customersWithAddresses: number;
  customersInTrial: number;
  customersWithPastDue: number;
  newCustomersThisMonth: number;
  churnedCustomersThisMonth: number;
  subscriptionDistribution: Record<string, number>;
}

/**
 * CustomerGrowthMetrics - Growth analysis
 */
export interface CustomerGrowthMetrics {
  startDate: Date;
  endDate: Date;
  newCustomers: number;
  churnedCustomers: number;
  netGrowth: number;
  growthRate: number;
  retentionRate: number;
}

/**
 * ChurnAnalysis - Churn metrics
 */
export interface ChurnAnalysis {
  totalCustomers: number;
  inactiveCustomers: number;
  churnRate: number;
  averageDaysSinceLastOrder: number;
  churnReasons: ChurnReason[];
}

/**
 * CustomerAdminListResult - Admin panel list
 */
export interface CustomerAdminListResult {
  customers: ListResult<CustomerListDto>;
  page: number;
  limit: number;
  hasMore: boolean;
  statistics: {
    totalLoyaltyPoints: number;
    activeSubscriptions: number;
  };
}

// ================================================================
// SEARCH CRITERIA (INPUTS)
// ================================================================

export interface CustomerSearchCriteria {
  query?: string;
  type?: string;
  hasActiveSubscription?: boolean;
  subscriptionPlanIds?: string[];
  inTrialPeriod?: boolean;
  isPastDue?: boolean;
  minLoyaltyPoints?: number;
  maxLoyaltyPoints?: number;
  country?: string;
  city?: string;
  hasDefaultAddress?: boolean;
  registeredAfter?: Date;
  registeredBefore?: Date;
  page?: number;
  limit?: number;
  sortBy?: CustomerSortField;
  sortOrder?: 'asc' | 'desc';
}

export interface CustomerFilterCriteria {
  type?: string;
  hasActiveSubscription?: boolean;
  subscriptionPlanId?: string;
  minLoyaltyPoints?: number;
  country?: string;
  registeredAfter?: Date;
  page?: number;
  limit?: number;
  sortBy?: CustomerSortField;
  sortOrder?: 'asc' | 'desc';
}

export interface CampaignTargetCriteria {
  minLoyaltyPoints?: number;
  hasActiveSubscription?: boolean;
  countries?: string[];
  excludeRecentPurchasers?: boolean;
  daysInactive?: number;
  tags?: string[];
}

