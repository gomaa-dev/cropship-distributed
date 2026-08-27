import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsNotEmpty, IsOptional, IsString } from 'class-validator';

import { ShipOrderCommand } from '@modules/order/application/commands/ship-order.command';

export class ShipOrderRequestDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  driverId: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  driverPhone: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  estimatedDelivery?: string | null;

  toCommand(orderId: string, actorId?: string): ShipOrderCommand {
    return {
      orderId,
      driverId: this.driverId,
      driverPhone: this.driverPhone,
      estimatedDelivery: this.estimatedDelivery ? new Date(this.estimatedDelivery) : null,
      actorId: actorId ?? null,
    };
  }
}
