import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';
import { PaymentMethod } from '@shared/domain/enums/prisma-enums';
import { ConfirmOrderCommand } from '@modules/order/application/commands/confirm-order.command';


export class ConfirmOrderRequestDto {
  @ApiProperty({ enum: PaymentMethod, example: PaymentMethod.FULL_PAYMENT })
  @IsEnum(PaymentMethod)
  @IsNotEmpty()
  paymentMethod: PaymentMethod;

  @ApiPropertyOptional({ example: 30 })
  @IsInt()
  @IsOptional()
  @Min(0)
  depositPercentage?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  notes?: string | null;

  toCommand(orderId: string, actorId?: string): ConfirmOrderCommand {
    return {
      orderId,
      actorId: actorId ?? null,
      paymentMethod: this.paymentMethod,
      depositPercentage: this.depositPercentage,
    };
  }
}
