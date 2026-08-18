import { DiscountType } from '@shared/domain/enums';

export interface SetProductDiscountCommand {
  readonly adminId: string;
  readonly productId: string;
  readonly discountType: DiscountType;
  readonly discountValue: number; // basis points or minor units
  readonly startsAt?: Date | null;
  readonly endsAt?: Date | null;
}
