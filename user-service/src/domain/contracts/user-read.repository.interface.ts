import { UserListDto } from '@shared/contracts/user/api/user-api.interface';
import { PaginatedResult } from '@shared/common/utils/pagination/types/pagination.types';

import { CustomerType, SupplierType, UserCountry, UserRole } from '@shared/domain/enums';

// NotificationSettingsDto removed for microservices
import { ListUsersQuery } from '../../application/queries/list-users.query';

// ===========================================================================
// READ MODELS (OUTPUTS)
// ===========================================================================

export interface UserRawResult {
  id: string;
  email: string;
  name: string | null;
  phoneNumber: string | null;
  role: UserRole;
  country: UserCountry;
  password?: string | null;
  isActive: boolean;
  emailVerified: boolean;
  phoneVerified: boolean;
  hasCompletedOnboarding: boolean;
  preferredLanguage: string;
  timezone: string;
  createdAt: Date;
  deletedAt: Date | null;
  devices?: { deviceToken: string }[];
  customerId?: string;
  referralCode?: string | null;
  supplierId?: string;
  type?: CustomerType | SupplierType;
}

/**
 * Lightweight view for Dropdowns, Search Typeaheads, and Summaries
 */
export interface UserSummaryDto {
  id: string;
  identity: string; // "John Doe (john@example.com)"
  role: UserRole;
  isActive: boolean;
  customerId?: string;
  supplierId?: string;
  deletedAt?: Date | null;
}

export interface UserRoleDistribution {
  role: UserRole;
  count: number;
}

export interface UserGrowthMetrics {
  startDate: Date;
  endDate: Date;
  newUsers: number;
  churnedUsers: number;
  netGrowth: number;
}

export interface UserAnalytics {
  totalUsers: number;
  activeUsers: number;
  verifiedUsers: number;
  adminCount: number;
  newThisMonth: number;
}

export interface UserAdminListResult {
  users: PaginatedResult<UserListDto>;
  statistics: {
    totalLogins: number;
    verifiedUsers: number;
  };
}

// ===========================================================================
// READ REPOSITORY INTERFACE
// ===========================================================================

export abstract class IUserReadRepository {
  // --- Core Listing ---
  abstract list(query: ListUsersQuery): Promise<PaginatedResult<UserListDto>>;
  abstract count(query?: Partial<ListUsersQuery>): Promise<number>;

  // --- Single-entity lookups ---
  abstract findRawByEmail(email: string): Promise<UserRawResult | null>;
  abstract findRawById(id: string): Promise<UserRawResult | null>;
  abstract findRawByPhone(phone: string): Promise<UserRawResult | null>;
  abstract findRawByCustomerId(customerId: string): Promise<UserRawResult | null>;
  abstract findRawBySupplierId(supplierId: string): Promise<UserRawResult | null>;
  abstract findRawByDriverId(driverId: string): Promise<UserRawResult | null>;

  // --- Metadata ---
  abstract getRole(userId: string): Promise<UserRole | null>;
  // getNotificationSettings removed

  // --- Analytics (genuinely distinct, not list queries) ---
  abstract getStatistics(): Promise<UserAnalytics>;
  abstract getGrowthMetrics(startDate: Date, endDate: Date): Promise<UserGrowthMetrics>;
  abstract getRoleDistribution(): Promise<UserRoleDistribution[]>;

  // --- Admin Specific (bundles list + stats) ---
  abstract getAdminList(query: ListUsersQuery): Promise<UserAdminListResult>;
}



