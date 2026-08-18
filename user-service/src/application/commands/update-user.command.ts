/**
 * UpdateUser Command
 * Interface describing the arguments for a write operation in the user module.
 * Place this beside use-cases and pass it to the corresponding handler.
 */
export interface UpdateUserCommand {
  readonly email?: string;
  readonly name?: string;
  readonly phoneNumber?: string;
  readonly hasCompletedOnboarding?: boolean;
  readonly preferredLanguage?: string;
  readonly isSystemAction?: boolean;
}
