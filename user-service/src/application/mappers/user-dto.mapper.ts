import {
  UserId as SharedUserId,
  SharedUserIdFactory,
  UserCompleteDto,
  UserIdentityDto,
  UserListDto,
  UserPublicDto,
} from '@shared/contracts/user/api/user-api.interface';

import {
  UserRawResult,
  UserSummaryDto,
} from '../../domain/contracts/user-read.repository.interface';
import { User } from '../../domain/aggregates/user.aggregate';

/**
 * Maps between Domain/Raw models and DTOs.
 * Segregated by Public (User-facing) and Admin/Internal (System-facing) intent.
 *
 * REFACTORED: Removed notification preferences and login tracking
 * - Notification preferences now in NotificationSettingsEntity
 * - Login tracking now in UserSecurityEntity
 */
export class UserDtoMapper {
  // ===========================================================================
  // 1. PUBLIC / FRONTEND MAPPINGS (Safety Focused)
  // ===========================================================================

  static toPublicDto(user: User): UserPublicDto {
    return {
      id: SharedUserIdFactory.fromString(user.id.value),
      email: user.email,
      phoneNumber: user.phoneNumber,
      name: user.name,
      displayName: user.getDisplayName(),
      role: user.role,
      country: user.country,
      isEmailVerified: user.verificationStatus.emailVerified,
      hasCompletedOnboarding: user.hasCompletedOnboarding,
      // Note: preferences removed - fetch from NotificationSettingsRepository if needed
    };
  }

  static toPublicFromRaw(raw: UserRawResult): UserPublicDto {
    return {
      id: SharedUserIdFactory.fromString(raw.id),
      email: raw.email,
      phoneNumber: raw.phoneNumber,
      name: raw.name,
      displayName: raw.name || (raw.email ? raw.email.split('@')[0] : '') || raw.phoneNumber || 'User',
      role: raw.role,
      country: raw.country,
      isEmailVerified: raw.emailVerified,
      hasCompletedOnboarding: raw.hasCompletedOnboarding,
      // Note: preferences removed - fetch from NotificationSettingsRepository if needed
    };
  }

  // ===========================================================================
  // 2. ADMIN / INTERNAL MAPPINGS (Management & Analytics)
  // ===========================================================================

  /** Detailed list view for Admin Panels */
  static toListDto(raw: any): UserListDto {
    const complete = this.toCompleteFromRaw(raw);
    const lockedUntil = raw.security?.lockedUntil ?? null;
    const isLocked = lockedUntil ? new Date(lockedUntil) > new Date() : false;

    return {
      ...complete,
      country: raw.country,
      updatedAt: raw.updatedAt,
      isLocked,
      lockedUntil: lockedUntil ? new Date(lockedUntil) : null,
      lastLoginAt: raw.security?.lastLoginAt ?? null,
      loginCount: raw.security?.loginCount ?? 0,
    };
  }

  /** Lightweight view for search results/dropdowns */
  static toSummaryDto(raw: any): UserSummaryDto {
    return {
      id: SharedUserIdFactory.fromString(raw.id),
      identity: raw.name ? `${raw.name} (${raw.email || ''})` : (raw.email || raw.phoneNumber || ''),
      role: raw.role,
      isActive: raw.isActive,
      customerId: raw.customerId,
      supplierId: raw.supplierId,
    };
  }

  // ===========================================================================
  // 3. INTEGRATION / AUTH MAPPINGS (System Contracts)
  // ===========================================================================

  static toCompleteDto(user: User): UserCompleteDto {
    return {
      id: SharedUserIdFactory.fromString(user.id.value),
      email: user.email,
      phoneNumber: user.phoneNumber,
      name: user.name,
      role: user.role,
      timezone: user.timezone,
      preferredLanguage: user.preferredLanguage,
      createdAt: user.createdAt,
      emailVerified: user.verificationStatus.emailVerified,
      phoneVerified: user.verificationStatus.phoneVerified,
      hasCompletedOnboarding: user.hasCompletedOnboarding,
      isActive: user.isActive,
      deletedAt: user.deletedAt,
      isFirstOrder: false,
      deviceTokens: [], // Core aggregate doesn't hold devices yet
    };
  }

  static toCompleteFromRaw(raw: any): UserCompleteDto {
    return {
      id: SharedUserIdFactory.fromString(raw.id),
      deviceTokens: raw.devices?.map((d: any) => d.deviceToken) || [],
      email: raw.email,
      phoneNumber: raw.phoneNumber,
      name: raw.name,
      role: raw.role,
      timezone: raw.timezone,
      preferredLanguage: raw.preferredLanguage,
      createdAt: raw.createdAt,
      emailVerified: raw.emailVerified,
      phoneVerified: raw.phoneVerified,
      hasCompletedOnboarding: raw.hasCompletedOnboarding,
      isActive: raw.isActive,
      customerId: raw.customerId,
      referralCode: raw.referralCode,
      inviteLink: raw.referralCode
        ? `https://cropship.app/invite?ref=${raw.referralCode}`
        : null,
      isFirstOrder: raw.orderCount === 0,
      supplierId: raw.supplierId,
      type: raw.type,
      deletedAt: raw.deletedAt,
    };
  }

  static toIdentityDto(user: User): UserIdentityDto {
    return {
      ...this.toCompleteDto(user),
      passwordHash: user.passwordHash,
    };
  }

  static toIdentityFromRaw(raw: UserRawResult): UserIdentityDto {
    return {
      ...this.toCompleteFromRaw(raw),
      passwordHash: raw.password || '',
      customerId: raw.customerId,
      supplierId: raw.supplierId,
    };
  }

  // ===========================================================================
  // 4. VALUE OBJECT REHYDRATION (DEPRECATED)
  // ===========================================================================
  // Note: Notification settings are now in NotificationSettingsRepository
  // This method is kept for backward compatibility but should not be used

  // ===========================================================================
  // 5. ITERATORS
  // ===========================================================================

  static toSummaryDtoMany(items: any[]): UserSummaryDto[] {
    return items.map((i) => this.toSummaryDto(i));
  }

  static toListDtoMany(items: any[]): UserListDto[] {
    return items.map((i) => this.toListDto(i));
  }

  static toPublicDtoMany(items: User[] | any[]): UserPublicDto[] {
    return items.map((i) => (i instanceof User ? this.toPublicDto(i) : this.toPublicFromRaw(i)));
  }
}



