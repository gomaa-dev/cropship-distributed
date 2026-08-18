/**
 * ForceLogoutUser Command Interface
 * Strictly for primitive DTO data transfer (§XVII)
 */
export interface ForceLogoutUserCommand {
  readonly adminId: string;
  readonly targetUserId: string;
  readonly revocationReason: string;
}
