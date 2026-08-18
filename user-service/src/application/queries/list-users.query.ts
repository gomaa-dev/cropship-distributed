import { UserCountry, UserRole } from '@shared/domain/enums';

export interface ListUsersQuery {
  // Search
  search?: string; // name, email, phone fulltext

  // Filters
  role?: UserRole;
  country?: UserCountry;
  isActive?: boolean;
  emailVerified?: boolean;
  hasCompletedOnboarding?: boolean;
  notificationsDisabled?: 'email' | 'push' | 'sms';

  // Date Ranges
  createdAfter?: string;
  createdBefore?: string;
  lastLoginBefore?: string; // for dormant users
  registeredBefore?: string; // for pending verification

  // Pagination & Sorting
  page?: number;
  limit?: number;
  sortBy?: string;
  orderBy?: 'asc' | 'desc';
}

