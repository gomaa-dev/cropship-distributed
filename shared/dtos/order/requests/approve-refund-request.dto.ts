import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, Min } from 'class-validator';
import { ApproveRefundRequestCommand } from '@modules/order/application/commands/approve-refund-request.command';

export class ApproveRefundRequestDto {
  @ApiProperty({ description: 'Optional admin notes', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  notes?: string;

  @ApiProperty({ description: 'Optional restocking fee in cents', required: false })
  @IsOptional()
  @IsNumber()
  @Min(0)
  restockingFee?: number;

  toCommand(refundRequestId: string, adminId: string): ApproveRefundRequestCommand {
    return {
      refundRequestId,
      adminId,
      notes: this.notes,
      restockingFee: this.restockingFee !== undefined ? BigInt(this.restockingFee) : undefined,
    };
  }
}
