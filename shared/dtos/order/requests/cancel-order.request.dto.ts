import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

import { CancelOrderCommand } from '@modules/order/application/commands/cancel-order.command';

export class CancelOrderRequestDto {
  @ApiPropertyOptional({ description: 'Reason for cancellation. Required for confirmed or processing orders.' })
  @IsString()
  @IsOptional()
  reason?: string;

  @ApiPropertyOptional({ description: 'Acknowledge warning for processing orders.' })
  @IsOptional()
  force?: boolean;

  toCommand(orderId: string, actorId?: string): CancelOrderCommand {
    return {
      orderId,
      reason: this.reason || 'Cancelled by customer',
      actorId: actorId ?? null,
    };
  }
}
