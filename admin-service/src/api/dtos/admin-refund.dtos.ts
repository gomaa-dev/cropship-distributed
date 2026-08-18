import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, Min } from 'class-validator';

export class ApproveRefundDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  @IsUUID()
  @IsNotEmpty()
  refundRequestId: string;

  @ApiProperty({ example: 500, description: 'Restocking fee in cents', required: false })
  @IsNumber()
  @IsOptional()
  @Min(0)
  restockingFee?: number;

  @ApiProperty({ example: 'Customer returned items in good condition', required: false })
  @IsString()
  @IsOptional()
  notes?: string;
}

export class RejectRefundDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  @IsUUID()
  @IsNotEmpty()
  refundRequestId: string;

  @ApiProperty({ example: 'Items show signs of use' })
  @IsString()
  @IsNotEmpty()
  reason: string;

  @ApiProperty({ example: 'See photos attached to case #123', required: false })
  @IsString()
  @IsOptional()
  notes?: string;
}
