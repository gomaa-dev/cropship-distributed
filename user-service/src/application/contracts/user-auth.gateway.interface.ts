import { RevocationReason } from '@shared/domain/enums';
import { UserId } from '@user/domain/value-objects/user-id.vo';

export abstract class IUserAuthGateway {
  abstract forceLogoutUser(userId: UserId, revocationReason: RevocationReason): Promise<number>;
  abstract initiatePasswordReset(userId: UserId): Promise<void>;
}

