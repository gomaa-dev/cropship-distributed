import { ApiProperty } from '@nestjs/swagger';

export class RefundResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  paymentId: string;

  @ApiProperty()
  amount: number;

  @ApiProperty()
  status: string;

  @ApiProperty()
  reason: string | null;

  @ApiProperty()
  gatewayRefundId: string | null;

  @ApiProperty()
  initiatedAt: string;

  @ApiProperty()
  completedAt: string | null;
}
