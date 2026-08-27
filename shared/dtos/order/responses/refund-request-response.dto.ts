import { ApiProperty } from '@nestjs/swagger';
import { RefundReasonCategory, RefundRequestStatus } from '@shared/domain/enums';

export class RefundRequestResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  orderId: string;

  @ApiProperty()
  amount: number;

  @ApiProperty()
  amountFormatted: string;

  @ApiProperty({ enum: RefundRequestStatus })
  status: RefundRequestStatus;

  @ApiProperty({ enum: RefundReasonCategory })
  reasonCategory: RefundReasonCategory;

  @ApiProperty({ required: false })
  reasonDetails?: string | null;

  @ApiProperty()
  createdAt: string;

  @ApiProperty({ required: false })
  processedAt?: string | null;
}
