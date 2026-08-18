import { IsEmail, IsEnum, IsOptional, IsPhoneNumber, IsString } from 'class-validator';

import { PasswordChangeReason } from '@shared/domain/enums/password-change-reason.enum';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import {
  AdminRole,
  CustomerType,
  SupplierType,
  UserCountry,
  UserRole,
} from '../../../../shared/domain/enums';
import { NotificationSettingsDto } from '../../../notification/internal/domain/contracts/notification-settings.read-repository.interface';
import { CreateUserCommand } from '../../internal/application/commands/create-user.command';

export interface UserPublicDto {
  id: string;
  email: string | null;
  phoneNumber: string | null;
  name: string | null;
  displayName: string;
  role: UserRole;
  country: string;
  isEmailVerified: boolean;
  hasCompletedOnboarding: boolean;
  preferences?: {
    emailNotifications: boolean;
    smsNotifications: boolean;
    pushNotifications: boolean;
    quietHours: {
      enabled: boolean;
      start: string | null;
      end: string | null;
    };
  };
}

// =================== ADMINY ==================
/**
 * Complete DTO for cross-module API (matches shared UserDTO)
 * Used for inter-module communication
 */
export interface UserCompleteDto {
  id: string;
  email: string | null;
  phoneNumber: string | null;
  name: string | null;
  role: UserRole;
  timezone: string;
  preferredLanguage: string;
  deviceTokens: string[];
  createdAt: Date;
  emailVerified: boolean;
  phoneVerified: boolean;
  hasCompletedOnboarding: boolean;
  isActive: boolean;
  deletedAt: Date | null;
  customerId?: string;
  referralCode?: string | null;
  inviteLink?: string | null;
  isFirstOrder: boolean;
  supplierId?: string;
  type?: CustomerType | SupplierType;
}

export interface UserListDto {
  id: string;
  email: string | null;
  name: string | null;
  role: UserRole;
  country: UserCountry;
  isActive: boolean;
  isLocked: boolean;
  lockedUntil: Date | null;
  emailVerified: boolean;
  phoneVerified: boolean;
  lastLoginAt: Date | null;
  loginCount: number;
  createdAt: Date;
  updatedAt: Date | null;
}
/**
 * Shared internally between User and Auth modules via UserAPI
 */
export interface UserIdentityDto {
  id: string;
  email: string | null;
  name: string | null;
  passwordHash: string | null;
  role: UserRole;
  phoneNumber: string | null;
  createdAt: Date;
  emailVerified: boolean;
  phoneVerified: boolean;
  preferredLanguage: string;
  hasCompletedOnboarding: boolean;
  isActive: boolean;
  deletedAt: Date | null;
  customerId?: string;
  supplierId?: string;
  type?: CustomerType | SupplierType;
}

export class CreateUserDto {
  constructor(init?: Partial<CreateUserDto>) {
    Object.assign(this, init);
  }

  @IsOptional()
  @IsEmail()
  readonly email?: string | null;

  @IsOptional()
  @IsString()
  // Note: We validate this as a string, not a 'password',
  // because it is already a hash at this stage.
  readonly passwordHash: string | null;

  @IsEnum(UserRole)
  readonly role: UserRole;

  @IsOptional()
  @IsString()
  readonly name?: string;

  @IsOptional()
  @IsString()
  readonly address?: string;

  @IsOptional()
  @IsPhoneNumber() // Ensures the bridge didn't mangle the format
  readonly phoneNumber?: string;

  @IsOptional()
  @IsEnum(CustomerType)
  readonly customerType?: CustomerType;

  @IsOptional()
  @IsEnum(SupplierType)
  readonly supplierType?: SupplierType;

  @IsOptional()
  @IsEnum(AdminRole)
  readonly adminRole?: AdminRole;

  toCommand(): CreateUserCommand {
    return {
      email: this.email,
      passwordHash: this.passwordHash,
      role: this.role,
      name: this.name,
      address: this.address,
      phoneNumber: this.phoneNumber,
      customerType: this.customerType,
      supplierType: this.supplierType,
      adminRole: this.adminRole,
    };
  }
}

/**
 * User API Abstract Class
 * Serves as the Gateway for cross-module communication.
 */
export abstract class IUserAPI {
  // ==========================================
  // COMMANDS
  // ==========================================

  abstract createUser(data: CreateUserDto): Promise<UserIdentityDto>;

  abstract updatePhoneNumber(userId: UserId, phoneNumber: string): Promise<void>;
  abstract verifyEmail(userId: UserId): Promise<void>;
  abstract verifyPhone(userId: UserId): Promise<void>;
  abstract updatePassword(
    userId: UserId,
    passwordHash: string,
    passwordChangeReason: PasswordChangeReason,
  ): Promise<void>;

  // ==========================================
  // QUERIES (General)
  // ==========================================

  abstract findCompleteById(userId: UserId): Promise<UserCompleteDto | null>;

  abstract findCompleteByCustomerId(customerId: string): Promise<UserCompleteDto | null>;

  abstract findCompleteBySupplierId(supplierId: string): Promise<UserCompleteDto | null>;

  abstract findCompleteByDriverId(driverId: string): Promise<UserCompleteDto | null>;

  abstract findCompleteByEmail(email: string): Promise<UserCompleteDto | null>;

  abstract findCompleteProfileByPhone(phoneNumber: string): Promise<UserCompleteDto | null>;

  abstract findPublicProfileByEmail(email: string): Promise<UserPublicDto | null>;
  abstract getPublicProfileByEmail(email: string): Promise<UserPublicDto>;

  // ==========================================
  // QUERIES (Identity/Security)
  // ==========================================

  /**
   * Specifically for the Auth Module.
   * Returns the Identity DTO which includes the password hash.
   */
  abstract findIdentityByEmail(email: string): Promise<UserIdentityDto | null>;
  abstract findIdentityById(userId: UserId): Promise<UserIdentityDto | null>;
  abstract findIdentityByPhoneNumber(phoneNumber: string): Promise<UserIdentityDto | null>;

  // ==========================================
  // METADATA QUERIES (Specific Fragments)
  // ==========================================

  abstract getRole(userId: UserId): Promise<UserRole>;

  abstract getNotificationPreferences(userId: UserId): Promise<NotificationSettingsDto>;

  abstract getOrCreateUserByEmail(data: {
    email: string;
    name: string;
    role: UserRole;
  }): Promise<UserIdentityDto>;
}
