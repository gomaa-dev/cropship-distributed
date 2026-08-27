import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { RevocationReason } from '@shared/domain/enums';
import { ForceLogoutUserCommand } from '@modules/user/application/commands/force-logout-user.command';

/**
 * ForceLogout Request DTO
 * Handles validation and conversion to Command
 */
export class ForceLogoutRequestDto {
  @ApiPropertyOptional({
    enum: RevocationReason,
    default: RevocationReason.SUSPICIOUS_ACTIVITY,
    description: 'Reason for session revocation',
  })
  @IsOptional()
  @IsEnum(RevocationReason)
  readonly revocationReason?: RevocationReason;

  toCommand(targetId: string, adminId: string): ForceLogoutUserCommand {
    return {
      adminId,
      targetUserId: targetId,
      revocationReason: this.revocationReason || RevocationReason.SUSPICIOUS_ACTIVITY,
    };
  }
}
