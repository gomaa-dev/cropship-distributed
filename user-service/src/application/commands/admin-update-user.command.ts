import { UserCountry, UserRole } from '@shared/domain/enums';

/**
 * AdminUpdateUser Command
 * Interface describing the arguments for a write operation in the user module.
 * Place this beside use-cases and pass it to the corresponding handler.
 */
export interface AdminUpdateUserCommand {
  readonly email?: string;
  readonly name?: string;
  readonly role?: UserRole;
  readonly isActive?: boolean;
  readonly hasCompletedOnboarding?: boolean;
  readonly country?: UserCountry;
  readonly phoneNumber?: string;
  readonly preferredLanguage?: string;
  readonly timezone?: string;
}

