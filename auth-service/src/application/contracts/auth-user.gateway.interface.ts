import { CreateUserDto, UserIdentityDto } from '@shared/contracts/user/api/user-api.interface';
import { UserRole } from '@shared/domain/enums';

import { PasswordChangeReason } from '@shared/domain/enums/password-change-reason.enum';
import { UserId } from '@shared/domain/value-object/user-id.vo';

/**
 * User Gateway Abstract Class
 * Anti-corruption layer between Auth and User modules
 */
export abstract class IAuthUserGateway {
  abstract createUser(data: CreateUserDto): Promise<UserIdentityDto>;
  abstract findByEmail(email: string): Promise<UserIdentityDto | null>;
  abstract findById(userId: UserId): Promise<UserIdentityDto | null>;
  abstract findByPhoneNumber(phoneNumber: string): Promise<UserIdentityDto | null>;
  abstract findUserRoleById(userId: UserId): Promise<UserRole | null>;

  // COMMANDS
  abstract updatePhoneNumber(userId: UserId, phoneNumber: string): Promise<void>;
  abstract markEmailAsVerified(userId: UserId): Promise<void>;
  abstract markPhoneAsVerified(userId: UserId): Promise<void>;
  abstract updatePassword(
    userId: UserId,
    passwordHash: string,
    passwordChangeReason: PasswordChangeReason,
  ): Promise<void>;
}


