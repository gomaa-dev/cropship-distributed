import { ApiProperty } from '@nestjs/swagger';

import { OrderSummaryDto } from './order.response.dto';

export class OrderListResponseDto {
  @ApiProperty({ type: [OrderSummaryDto] }) items: OrderSummaryDto[];
  @ApiProperty() total: number;
  @ApiProperty() page: number;
  @ApiProperty() limit: number;
}
