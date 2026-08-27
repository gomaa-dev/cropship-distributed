import { IsString, IsNotEmpty, IsBoolean } from 'class-validator';

import { ValidatePromoCommand } from '@modules/promotion/application/commands/validate-promo.command';

export class ValidatePromoDto {
  @IsString()
  @IsNotEmpty()
  code: string;

  @IsString()
  orderTotal: string; // BigInt as string

  @IsString()
  deliveryFee: string; // BigInt as string

  @IsString()
  currency: string;

  @IsBoolean()
  isFirstOrder: boolean;

  toCommand(customerId: string): ValidatePromoCommand {
    return {
      code: this.code,
      customerId,
      orderTotal: BigInt(this.orderTotal),
      deliveryFee: BigInt(this.deliveryFee),
      currency: this.currency,
      isFirstOrder: this.isFirstOrder,
    };
  }
}
