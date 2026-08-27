import { ApiProperty } from '@nestjs/swagger';
import { ManualPaymentMethodType } from '../../../internal/domain/enums/manual-payment-method-type.enum';

export class ManualPaymentMethodConfigResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty({ enum: ManualPaymentMethodType })
  type: ManualPaymentMethodType;

  @ApiProperty()
  displayName: string;

  @ApiProperty()
  displayNameAr: string;

  @ApiProperty()
  imageUrl: string;

  @ApiProperty()
  displayOrder: number;

  @ApiProperty()
  isActive: boolean;

  @ApiProperty({ required: false, description: 'Business wallet number for mobile money' })
  walletNumber?: string | null;

  @ApiProperty({ required: false, description: 'Business InstaPay address' })
  instapayAddress?: string | null;

  @ApiProperty({ required: false, description: 'Business account holder name for bank transfer' })
  holderName?: string | null;

  @ApiProperty({ required: false, description: 'Business account number for bank transfer' })
  accountNumber?: string | null;
}
