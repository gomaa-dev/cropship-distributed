import { Payment } from '../../domain/aggregates/payment.aggregate';
import { PaymentResponseDto } from '../../application/dtos/responses/payment.response.dto';
import { ManualPaymentMethodConfigResponseDto } from '../../application/dtos/responses/manual-payment-method-config.response.dto';

export class PaymentDtoMapper {
  static toDto(payment: Payment): PaymentResponseDto {
    return {
      id: payment.id.toString(),
      orderId: payment.orderId,
      customerId: payment.customerId,
      status: payment.status,
      authorizedAmount: Number(payment.authorizedAmount.cents),
      capturedAmount: Number(payment.capturedAmount.cents),
      refundedAmount: Number(payment.refundedAmount.cents),
      currency: payment.authorizedAmount.currency,
      createdAt: payment.createdAt.toISOString(),
      updatedAt: payment.updatedAt.toISOString(),
    };
  }

  static toDtoFromRaw(raw: any): PaymentResponseDto {
    return {
      id: raw.id,
      orderId: raw.orderId,
      customerId: raw.customerId,
      status: raw.status,
      authorizedAmount: Number(raw.authorizedAmount),
      capturedAmount: Number(raw.capturedAmount),
      refundedAmount: Number(raw.refundedAmount),
      currency: raw.currency,
      createdAt: raw.createdAt.toISOString(),
      updatedAt: raw.updatedAt.toISOString(),
      manualPaymentTransactions: raw.transactions?.[0] ? {
        method: raw.transactions[0].method,
        walletPhone: raw.transactions[0].walletPhone,
        instapayAddress: raw.transactions[0].instapayAddress,
        senderName: raw.transactions[0].senderName,
        screenshotUrl: raw.transactions[0].screenshotUrls.join(','),
        screenshotUrls: raw.transactions[0].screenshotUrls,
        reference: raw.transactions[0].reference,
        submittedAt: raw.transactions[0].submittedAt.toISOString(),
      } : undefined,
    };
  }

  static toManualConfigDtoFromRaw(raw: any): ManualPaymentMethodConfigResponseDto {
    return {
      id: raw.id,
      type: raw.type,
      displayName: raw.displayName,
      displayNameAr: raw.displayNameAr,
      imageUrl: raw.imageUrl,
      displayOrder: raw.displayOrder,
      isActive: raw.isActive,
      walletNumber: raw.walletNumber,
      instapayAddress: raw.instapayAddress,
      holderName: raw.holderName,
      accountNumber: raw.accountNumber,
    };
  }

  static toManualConfigDtoMany(items: any[]): ManualPaymentMethodConfigResponseDto[] {
    return items.map(i => this.toManualConfigDtoFromRaw(i));
  }
}
