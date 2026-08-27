import { ApiProperty } from '@nestjs/swagger';
import { RefundHistoryItemDto } from './refund-history-item.dto';

export class RefundHistoryResponseDto {
  @ApiProperty({ type: [RefundHistoryItemDto] })
  items: RefundHistoryItemDto[];

  @ApiProperty()
  totalRefunded: number;

  @ApiProperty()
  totalRefundedFormatted: string;

  @ApiProperty()
  remainingRefundable: number;

  @ApiProperty()
  remainingRefundableFormatted: string;
}
