import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsUUID } from 'class-validator';
import { ReorderItemsCommand } from '@modules/order/application/commands/reorder-items.command';

export class ReorderRequestDto {
  @ApiProperty({
    description: 'The ID of the current cart to add items to',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsUUID()
  @IsNotEmpty()
  cartId: string;

  toCommand(orderId: string, customerId: string): ReorderItemsCommand {
    return {
      orderId,
      cartId: this.cartId,
      customerId,
    };
  }
}
