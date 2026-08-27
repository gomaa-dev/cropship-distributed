import { ApiProperty } from '@nestjs/swagger';
import { RefundReasonCategory, RefundRequestStatus } from '@shared/domain/enums';

export class RefundHistoryItemDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  amount: number;

  @ApiProperty()
  amountFormatted: string;

  @ApiProperty({ enum: RefundRequestStatus })
  status: RefundRequestStatus;

  @ApiProperty({ enum: RefundReasonCategory })
  reasonCategory: RefundReasonCategory;

  @ApiProperty()
  createdAt: string;
}
