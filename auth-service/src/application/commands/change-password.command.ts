import { UserId } from '@shared/domain/value-object/user-id.vo';

export interface ChangePasswordCommand {
  readonly userId: UserId;
  readonly currentPassword: string;
  readonly newPassword: string;
}
