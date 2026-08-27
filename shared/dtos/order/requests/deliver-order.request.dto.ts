import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

import { DeliverOrderCommand } from '@modules/order/application/commands/deliver-order.command';

export class DeliverOrderRequestDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  notes?: string | null;

  toCommand(orderId: string, actorId?: string): DeliverOrderCommand {
    return {
      orderId,
      actorId: actorId ?? null,
    };
  }
}
