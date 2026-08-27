import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { RejectRefundRequestCommand } from '@modules/order/application/commands/reject-refund-request.command';

export class RejectRefundRequestDto {
  @ApiProperty({ description: 'Reason for rejecting the refund request' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  reason: string;

  @ApiProperty({ description: 'Optional internal notes', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  notes?: string;

  toCommand(refundRequestId: string, adminId: string): RejectRefundRequestCommand {
    return {
      refundRequestId,
      adminId,
      reason: this.reason,
      notes: this.notes,
    };
  }
}
