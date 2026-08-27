import { ApiProperty } from '@nestjs/swagger';

export class PaymentResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  orderId: string;

  @ApiProperty()
  customerId: string;

  @ApiProperty()
  status: string;

  @ApiProperty()
  authorizedAmount: number;

  @ApiProperty()
  capturedAmount: number;

  @ApiProperty()
  refundedAmount: number;

  @ApiProperty()
  currency: string;

  @ApiProperty()
  createdAt: string;

  @ApiProperty()
  updatedAt: string;

  @ApiProperty({ required: false })
  manualPaymentTransactions?: {
    method: string;
    walletPhone?: string;
    instapayAddress?: string;
    senderName?: string;
    screenshotUrl: string;
    screenshotUrls?: string[];
    reference?: string;
    submittedAt: string;
  };
}
