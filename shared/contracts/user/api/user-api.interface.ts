import { IsEmail, IsEnum, IsOptional, IsPhoneNumber, IsString } from 'class-validator';

import {
  AdminRole,
  CustomerType,
  SupplierType,
  UserCountry,
  UserRole,
} from '../../../../shared/domain/enums';

// Brand Types to maintain type safety over the wire
export type UserId = string & { readonly __brand: 'UserId' };

export const SharedUserIdFactory = {
  fromString: (id: string): UserId => {
    if (!id || id.trim() === '') {
      throw new Error('UserId cannot be empty');
    }
    return id as UserId;
  }
};

export interface UserPublicDto {
  id: UserId;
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

export interface UserCompleteDto {
  id: UserId;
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
  id: UserId;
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

export interface UserIdentityDto {
  id: UserId;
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
  readonly passwordHash?: string | null;

  @IsEnum(UserRole)
  readonly role: UserRole;

  @IsOptional()
  @IsString()
  readonly name?: string;

  @IsOptional()
  @IsString()
  readonly address?: string;

  @IsOptional()
  @IsPhoneNumber()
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
}

export interface NotificationSettingsDto {
  email: boolean;
  sms: boolean;
  push: boolean;
}

export abstract class IUserAPI {
  abstract createUser(data: CreateUserDto): Promise<UserIdentityDto>;
  abstract updatePhoneNumber(userId: UserId, phoneNumber: string): Promise<void>;
  abstract verifyEmail(userId: UserId): Promise<void>;
  abstract verifyPhone(userId: UserId): Promise<void>;
  abstract updatePassword(
    userId: UserId,
    passwordHash: string,
    passwordChangeReason: string,
  ): Promise<void>;

  abstract findCompleteById(userId: UserId): Promise<UserCompleteDto | null>;
  abstract findCompleteByCustomerId(customerId: string): Promise<UserCompleteDto | null>;
  abstract findCompleteBySupplierId(supplierId: string): Promise<UserCompleteDto | null>;
  abstract findCompleteByDriverId(driverId: string): Promise<UserCompleteDto | null>;
  abstract findCompleteByEmail(email: string): Promise<UserCompleteDto | null>;
  abstract findCompleteProfileByPhone(phoneNumber: string): Promise<UserCompleteDto | null>;
  abstract findPublicProfileByEmail(email: string): Promise<UserPublicDto | null>;
  abstract getPublicProfileByEmail(email: string): Promise<UserPublicDto>;

  abstract findIdentityByEmail(email: string): Promise<UserIdentityDto | null>;
  abstract findIdentityById(userId: UserId): Promise<UserIdentityDto | null>;
  abstract findIdentityByPhoneNumber(phoneNumber: string): Promise<UserIdentityDto | null>;

  abstract getRole(userId: UserId): Promise<UserRole>;
  abstract getNotificationPreferences(userId: UserId): Promise<NotificationSettingsDto>;
  abstract getOrCreateUserByEmail(data: {
    email: string;
    name: string;
    role: UserRole;
  }): Promise<UserIdentityDto>;
}

