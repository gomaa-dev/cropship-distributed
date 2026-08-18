import { RevocationReason } from '@shared/domain/enums';

/**
 * Auth API Abstract Class
 * Serves as the Gateway for cross-module communication.
 */
export abstract class IAuthAPI {
  // ==========================================
  // COMMANDS
  // ==========================================

  abstract logoutAllSessions(userId: string, revocationReason?: RevocationReason): Promise<number>;
  abstract initiatePasswordReset(userId: string): Promise<void>;
  abstract changePassword(userId: string, currentPassword: string, newPassword: string): Promise<void>;
}
