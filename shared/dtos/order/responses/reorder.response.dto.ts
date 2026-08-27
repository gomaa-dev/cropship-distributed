import { ApiProperty } from '@nestjs/swagger';

export class ReorderItemResultDto {
  @ApiProperty()
  productId: string;

  @ApiProperty()
  success: boolean;

  @ApiProperty({ required: false })
  message?: string;
}

export class ReorderResponseDto {
  @ApiProperty()
  orderId: string;

  @ApiProperty()
  cartId: string;

  @ApiProperty()
  totalItems: number;

  @ApiProperty()
  addedItems: number;

  @ApiProperty()
  failedItems: number;

  @ApiProperty({ type: [ReorderItemResultDto] })
  results: ReorderItemResultDto[];
}
