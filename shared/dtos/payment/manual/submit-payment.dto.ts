import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsOptional, IsString, IsUrl, Matches, ValidateIf, IsArray } from 'class-validator';
import { ManualPaymentMethodType } from '../../../internal/domain/enums/manual-payment-method-type.enum';

export class SubmitPaymentDto {
  @ApiProperty({
    enum: ManualPaymentMethodType,
    description: 'The manual payment method used',
    example: ManualPaymentMethodType.INSTAPAY,
  })
  @IsEnum(ManualPaymentMethodType)
  @IsNotEmpty()
  method: ManualPaymentMethodType;

  @ApiPropertyOptional({
    description: 'Wallet phone number (required for wallet methods)',
    example: '01012345678',
  })
  @ValidateIf(o => [
    ManualPaymentMethodType.VODAFONE_CASH,
    ManualPaymentMethodType.ORANGE_MONEY,
    ManualPaymentMethodType.ETISALAT_CASH
  ].includes(o.method))
  @IsString()
  @IsNotEmpty()
  walletPhone?: string;

  @ApiPropertyOptional({
    description: 'InstaPay address (required for INSTAPAY)',
    example: 'cropship1',
  })
  @ValidateIf(o => o.method === ManualPaymentMethodType.INSTAPAY)
  @IsString()
  @IsNotEmpty()
  @Matches(/^[^@]/, { message: 'instapayAddress must not start with @' })
  instapayAddress?: string;

  @ApiPropertyOptional({
    description: 'Sender name (required for BANK_TRANSFER)',
    example: 'Jane Doe',
  })
  @ValidateIf(o => o.method === ManualPaymentMethodType.BANK_TRANSFER)
  @IsString()
  @IsNotEmpty()
  senderName?: string;

  @ApiPropertyOptional({
    description: 'The URL or key of the uploaded screenshot, or comma-separated list of URLs/keys',
    example: 'payments/123-screenshot.png',
  })
  @IsString()
  @IsOptional()
  screenshotUrl?: string;

  @ApiPropertyOptional({
    description: 'Array of screenshot URLs or keys (for multiple proof uploads)',
    type: [String],
  })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  screenshotUrls?: string[];

  @ApiPropertyOptional({
    description: 'The reference number or transaction ID',
    example: 'TXN123456789',
  })
  @IsString()
  @IsOptional()
  reference?: string;
}
