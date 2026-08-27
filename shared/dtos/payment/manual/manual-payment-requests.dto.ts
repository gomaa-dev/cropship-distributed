import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class RequestManualPaymentDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @IsString()
  @IsNotEmpty()
  orderId: string;

  @ApiProperty({ example: 100.5 })
  @IsNumber()
  @Min(0)
  amount: number;

  @ApiProperty({ example: 'INSTAPAY' })
  @IsString()
  @IsNotEmpty()
  paymentMethod: string;
}

export class ConfirmPaymentDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @IsString()
  @IsNotEmpty()
  paymentId: string;

  @ApiPropertyOptional({ example: 'TXN-123456' })
  @IsString()
  @IsOptional()
  transactionReference?: string;
}

export class InitiateRefundDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @IsString()
  @IsNotEmpty()
  paymentId: string;

  @ApiProperty({ example: 50.0 })
  @IsNumber()
  @Min(0)
  amount: number;

  @ApiProperty({ example: 'Customer requested refund' })
  @IsString()
  @IsNotEmpty()
  reason: string;
}
