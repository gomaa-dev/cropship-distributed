import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, MaxLength, Min } from 'class-validator';
import { RefundReasonCategory } from '@shared/domain/enums';
import { SubmitRefundRequestCommand } from '@modules/order/application/commands/submit-refund-request.command';

export class SubmitRefundRequestDto {
  @ApiProperty({ description: 'The ID of the payment to refund' })
  @IsUUID()
  @IsNotEmpty()
  paymentId: string;

  @ApiProperty({ description: 'The amount to refund in cents' })
  @IsNumber()
  @Min(1)
  @IsNotEmpty()
  amount: number;

  @ApiProperty({ enum: RefundReasonCategory, description: 'The reason category for the refund' })
  @IsEnum(RefundReasonCategory)
  @IsNotEmpty()
  reasonCategory: RefundReasonCategory;

  @ApiProperty({ description: 'Optional details about the refund reason', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  reasonDetails?: string;

  toCommand(orderId: string, customerId: string): SubmitRefundRequestCommand {
    return {
      orderId,
      paymentId: this.paymentId,
      amount: BigInt(this.amount),
      reasonCategory: this.reasonCategory,
      reasonDetails: this.reasonDetails,
      customerId,
    };
  }
}
