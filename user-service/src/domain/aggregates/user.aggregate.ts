import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';
import {
  AdminRole,
  CustomerType,
  SupplierType,
  UserCountry,
  UserRole,
} from '@shared/domain/enums';
import { UserId } from '@user/domain/value-objects/user-id.vo';

import { VerificationStatus } from './value-objects/verification-status.vo';

import { PasswordChangeReason } from '@shared/domain/enums/password-change-reason.enum';
import {
  AccountLockedEvent,
  UserCreatedEvent,
  UserCreatedPayload,
  UserDeactivatedEvent,
  UserEmailVerifiedEvent,
  UserForceLoggedOutByAdminEvent,
  UserPasswordChangedEvent,
  UserPhoneVerifiedEvent,
  UserProfileUpdatedEvent,
  UserReactivatedEvent,
  UserUnlockedByAdminEvent,
} from '../events/user';
import { PasswordResetCompletedEvent } from '../events/user/password-reset-completed-event';
import {
  InvalidPasswordChangeReasonException,
  PhoneNumberRequiredException,
  UserInvariantViolationError,
  UserPermissionDeniedError,
} from '../exceptions/user.exceptions';

export interface UserPersistenceProps {
  id: string;
  email: string | null;
  password: string | null;
  name: string | null;
  phoneNumber: string | null;
  country: UserCountry;
  role: UserRole;
  isActive: boolean;
  preferredLanguage: string;
  timezone: string;
  emailVerified: boolean;
  phoneVerified: boolean;
  hasCompletedOnboarding: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  version: number;
}

/**
 * Internal State Interface
 * Only used for Creation and Rehydration
 *
 * REFACTORED: Following Separation of Concerns principle
 * - Removed notification preferences (moved to NotificationSettingsEntity)
 * - Removed login tracking (moved to UserSecurityEntity)
 * - Removed address field (redundant with CustomerAddressEntity)
 */
export interface UserProps {
  id: UserId;
  email: string | null;
  passwordHash: string | null;
  name: string | null;
  phoneNumber: string | null;
  country: UserCountry;
  role: UserRole;

  // Localization (Identity-level preferences)
  preferredLanguage: string;
  timezone: string;

  // State
  isActive: boolean;
  hasCompletedOnboarding: boolean;
  isDeleted: boolean; // Replaces deletedAt logic for boolean checks

  // Value Objects
  verificationStatus: VerificationStatus;

  // Auditing
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  version: number;
}

export class User extends BaseAggregateRoot<UserProps> {
  private constructor(private readonly _props: UserProps) {
    super();
    this.validateInvariants();
  }

  // ==================== PERSISTENCE PROTOCOL ====================

  getOriginalState(): UserProps {
    return {
      ...this._props,
    };
  }

  // ==================== FACTORY METHODS ====================

  static create(command: {
    email?: string | null;
    passwordHash: string | null;
    name?: string;
    phoneNumber?: string;
    country?: UserCountry;
    role: UserRole;
    customerType?: CustomerType;
    supplierType?: SupplierType;
    adminRole?: AdminRole;
    preferredLanguage?: string;
    timezone?: string;
    occuredAt: Date;
  }): User {
    const id = UserId.create();
    const email = User.normalizeEmail(command.email);
    const name = User.normalizeName(command.name) || null;
    const phoneNumber = User.normalizePhoneNumber(command.phoneNumber) || null;

    // Business Rule: Customers and Drivers must have a phone number at creation
    if ((command.role === UserRole.CUSTOMER || command.role === UserRole.DRIVER) && !phoneNumber) {
      throw new PhoneNumberRequiredException(command.role);
    }

    const user = new User({
      id,
      email,
      passwordHash: command.passwordHash,
      name,
      phoneNumber,
      country: command.country || UserCountry.EG,
      role: command.role,
      preferredLanguage: command.preferredLanguage || 'ar',
      timezone: command.timezone || 'UTC',
      createdAt: new Date(),
      updatedAt: new Date(),
      isActive: true,
      hasCompletedOnboarding: false,
      isDeleted: false,
      verificationStatus: VerificationStatus.createUnverified(),
      deletedAt: null,
      version: 1,
    });

    user.addEvent(
      new UserCreatedEvent(user.id.value, {
        role: command.role,
        email,
        name,
        preferredLanguage: command.preferredLanguage || 'ar',
        timezone: command.timezone || 'UTC',
        ...(command.role === UserRole.CUSTOMER && { customerType: command.customerType }),
        ...(command.role === UserRole.SUPPLIER && { supplierType: command.supplierType }),
        ...(command.role === UserRole.ADMIN && { adminRole: command.adminRole }),
      } as UserCreatedPayload),
    );

    return user;
  }

  static rehydrate(props: UserProps): User {
    const user = new User(props);
    user.hydrateVersion(props.version);
    return user;
  }

  // ==================== INVARIANTS ====================

  private validateInvariants(): void {
    // 1. Deleted users cannot be active
    if (this._props.isDeleted && this._props.isActive) {
      throw new UserInvariantViolationError();
    }

    // 2. Phone Verification requires phone number
    if (this._props.verificationStatus.phoneVerified && !this._props.phoneNumber) {
      throw new UserInvariantViolationError();
    }

    // 3. Drivers must have phone numbers (Business Rule)
    if (this._props.role === UserRole.DRIVER && !this._props.phoneNumber) {
      throw new UserInvariantViolationError();
    }
  }

  // ==================== COMMANDS (Mutations) ====================

  updateProfile(
    changes: Partial<{
      name: string;
      phoneNumber: string;
      country: UserCountry;
      preferredLanguage: string;
      timezone: string;
    }>,
  ): void {
    const appliedChanges: any = {};
    let hasChanged = false;

    // 1. Name Update
    if (changes.name !== undefined) {
      const normalized = User.normalizeName(changes.name) || null;
      if (this._props.name !== normalized) {
        this._props.name = normalized;
        appliedChanges.name = normalized;
        hasChanged = true;
      }
    }

    // 2. Country Update
    if (changes.country !== undefined && this._props.country !== changes.country) {
      this._props.country = changes.country;
      appliedChanges.country = changes.country;
      hasChanged = true;
    }

    // 3. Localization Updates
    if (
      changes.preferredLanguage !== undefined &&
      this._props.preferredLanguage !== changes.preferredLanguage
    ) {
      this._props.preferredLanguage = changes.preferredLanguage;
      appliedChanges.preferredLanguage = changes.preferredLanguage;
      hasChanged = true;
    }

    if (changes.timezone !== undefined && this._props.timezone !== changes.timezone) {
      this._props.timezone = changes.timezone;
      appliedChanges.timezone = changes.timezone;
      hasChanged = true;
    }

    // 4. Phone Number Update (Complex Invariant)
    if (changes.phoneNumber !== undefined) {
      const normalized = User.normalizePhoneNumber(changes.phoneNumber) || null;
      if (this._props.phoneNumber !== normalized) {
        this._props.phoneNumber = normalized;
        appliedChanges.phoneNumber = normalized;

        // Side Effect: Reset verification status
        this._props.verificationStatus = this._props.verificationStatus.resetPhoneVerification();
        appliedChanges.phoneVerified = false;

        hasChanged = true;
      }
    }

    // 5. Finalize if state actually changed
    if (hasChanged) {
      this.touch(); // Updates updatedAt
      this.validateInvariants(); // Ensure the combo is valid

      this.addEvent(
        new UserProfileUpdatedEvent(this.id.value, {
          changes: appliedChanges, // Only send the 'diff'
        }),
      );
    }
  }

  changePassword(newPasswordHash: string, passwordChangeReason: PasswordChangeReason): void {
    this._props.passwordHash = newPasswordHash;
    this.touch();
    this.validateInvariants();
    switch (passwordChangeReason) {
      case PasswordChangeReason.PASSWORD_RESET:
      case PasswordChangeReason.ADMIN_INITIATED:
        this.addEvent(new PasswordResetCompletedEvent(this.id.value, {}));
        break;
      case PasswordChangeReason.USER_INITIATED:
        this.addEvent(new UserPasswordChangedEvent(this.id.value, {}));
        break;
      default:
        throw new InvalidPasswordChangeReasonException();
    }
  }

  changeEmail(newEmail: string): void {
    const normalized = User.normalizeEmail(newEmail);
    if (this._props.email === normalized) return;

    this._props.email = normalized;
    this._props.verificationStatus = this._props.verificationStatus.resetEmailVerification();
    this.touch();
    this.validateInvariants();

    this.addEvent(
      new UserProfileUpdatedEvent(this.id.value, {
        changes: { email: normalized },
      }),
    );
  }

  changeRole(newRole: UserRole): void {
    if (this._props.role === newRole) return;

    this._props.role = newRole;
    this.touch();
    this.validateInvariants();

    this.addEvent(
      new UserProfileUpdatedEvent(this.id.value, {
        changes: { role: newRole },
      }),
    );
  }

  verifyEmail(): void {
    if (this._props.verificationStatus.emailVerified) return;

    this._props.verificationStatus = this._props.verificationStatus.markEmailAsVerified();
    this.touch();
    this.validateInvariants();

    this.addEvent(
      new UserEmailVerifiedEvent(this.id.value, {
        email: this.email || '',
      }),
    );
  }

  verifyPhone(): void {
    if (!this._props.phoneNumber) {
      throw new UserInvariantViolationError();
    }

    if (this._props.verificationStatus.phoneVerified) return;

    this._props.verificationStatus = this._props.verificationStatus.markPhoneAsVerified();
    this.touch();
    this.validateInvariants();

    this.addEvent(
      new UserPhoneVerifiedEvent(this.id.value, {
        phoneNumber: this._props.phoneNumber,
      }),
    );
  }

  deactivate(): void {
    if (!this._props.isActive) return;

    this._props.isActive = false;
    this.touch();
    this.validateInvariants();

    this.addEvent(new UserDeactivatedEvent(this.id.value, {}));
  }

  reactivate(): void {
    if (this._props.isActive) return;
    if (this._props.isDeleted) {
      throw new UserInvariantViolationError();
    }

    this._props.isActive = true;
    this.touch();
    this.validateInvariants();

    this.addEvent(new UserReactivatedEvent(this.id.value, {}));
  }

  restore(): void {
    if (!this.isDeleted) return;

    this._props.isDeleted = false;
    this._props.isActive = true;
    this._props.deletedAt = null;
    this.touch();
    this.validateInvariants();

    this.addEvent(new UserReactivatedEvent(this.id.value, {}));
  }

  delete(): void {
    if (this._props.isDeleted) return;

    this._props.isDeleted = true;
    this._props.isActive = false;
    this._props.deletedAt = new Date();
    this.touch();
    this.validateInvariants();

    // Note: No event usually emitted here if using soft-delete,
    // but you might want a UserDeletedEvent for GDPR cleanup processes.
  }

  completeOnboarding(): void {
    if (this._props.hasCompletedOnboarding) return;

    this._props.hasCompletedOnboarding = true;
    this.touch();
    this.validateInvariants();

    // You might want to emit an event here later
  }

  recordForceLogout(reason: string, sessionCount: number): void {
    this.addEvent(
      new UserForceLoggedOutByAdminEvent(this.id.value, {
        revocationReason: reason,
        sessionCount,
      }),
    );
  }

  recordUnlockByAdmin(): void {
    this.addEvent(new UserUnlockedByAdminEvent(this.id.value, {}));
  }

  recordAccountLock(failedAttempts: number, lockedUntil: Date): void {
    this.addEvent(
      new AccountLockedEvent(this.id.value, {
        lockedUntil,
        reason: `Max failed attempts reached: ${failedAttempts}`,
      }),
    );
  }

  // ==================== DOMAIN LOGIC (Rules & Permissions) ====================

  /**
   * Defines the "Good Standing" Policy
   */
  isInGoodStanding(): boolean {
    return (
      this._props.isActive && !this._props.isDeleted && this._props.verificationStatus.emailVerified
    );
  }

  canPlaceOrders(): boolean {
    return (
      this.isCustomer() &&
      this.isInGoodStanding() &&
      this._props.verificationStatus.isFullyVerified()
    );
  }

  requireCanPlaceOrders(): void {
    if (!this.isCustomer()) {
      throw new UserPermissionDeniedError();
    }
    if (!this.isInGoodStanding()) {
      throw new UserInvariantViolationError();
    }
    if (!this._props.verificationStatus.isFullyVerified()) {
      throw new UserInvariantViolationError();
    }
  }

  canManageOrders(): boolean {
    return (this.isSupplier() || this.isAdmin()) && this.isInGoodStanding();
  }

  canDeliverOrders(): boolean {
    return (
      this.isDriver() && this.isInGoodStanding() && this._props.verificationStatus.phoneVerified
    );
  }

  // ==================== GETTERS (State Exposure) ====================
  // We expose primitives or immutable Value Objects only

  override get id(): UserId {
    return this._props.id;
  }
  get email(): string | null {
    return this._props.email;
  }
  get name(): string | null {
    return this._props.name;
  }
  get phoneNumber(): string | null {
    return this._props.phoneNumber;
  }
  get role(): UserRole {
    return this._props.role;
  }
  get isActive(): boolean {
    return this._props.isActive;
  }
  get hasCompletedOnboarding(): boolean {
    return this._props.hasCompletedOnboarding;
  }
  get isDeleted(): boolean {
    return this._props.isDeleted;
  }
  get country(): UserCountry {
    return this._props.country;
  }
  get preferredLanguage(): string {
    return this._props.preferredLanguage;
  }
  get timezone(): string {
    return this._props.timezone;
  }
  get verificationStatus(): VerificationStatus {
    return this._props.verificationStatus;
  }
  get createdAt(): Date {
    return this._props.createdAt;
  }
  get updatedAt(): Date {
    return this._props.updatedAt;
  }
  get deletedAt(): Date | null {
    return this._props.deletedAt;
  }

  // Exposing the password hash is dangerous even in domain,
  // but if Repositories need it for comparison, be careful.
  get passwordHash(): string | null {
    return this._props.passwordHash;
  }

  hasPassword(): boolean {
    return this._props.passwordHash !== null;
  }

  toObject(): UserProps {
    return { ...this._props };
  }

  // ==================== HELPERS ====================

  private touch(): void {
    this._props.updatedAt = new Date();
  }

  isAdmin(): boolean {
    return this._props.role === UserRole.ADMIN;
  }
  isCustomer(): boolean {
    return this._props.role === UserRole.CUSTOMER;
  }
  isSupplier(): boolean {
    return this._props.role === UserRole.SUPPLIER;
  }
  isDriver(): boolean {
    return this._props.role === UserRole.DRIVER;
  }

  getDisplayName(): string {
    return this._props.name || (this._props.email ? this._props.email.split('@')[0] : '') || this._props.phoneNumber || 'User';
  }

  private getTimezoneForCountry(): string {
    // Use user's preferred timezone if set, otherwise fallback to country default
    if (this._props.timezone && this._props.timezone !== 'UTC') {
      return this._props.timezone;
    }

    const timezoneMap: Record<UserCountry, string> = {
      [UserCountry.EG]: 'Africa/Cairo',
      [UserCountry.SA]: 'Asia/Riyadh',
    };
    return timezoneMap[this._props.country] || 'UTC';
  }

  // ==================== STATIC NORMALIZATION ====================

  static normalizeEmail(email: string | null | undefined): string | null {
    return email ? email.toLowerCase().trim() : null;
  }

  static normalizeName(name: string | undefined): string | undefined {
    if (!name) return undefined;
    const trimmed = name.trim();
    return trimmed.length === 0 ? undefined : trimmed;
  }

  static normalizePhoneNumber(phoneNumber: string | undefined): string | undefined {
    if (!phoneNumber) return undefined;
    const trimmed = phoneNumber.trim();
    return trimmed.length === 0 ? undefined : trimmed;
  }
}


