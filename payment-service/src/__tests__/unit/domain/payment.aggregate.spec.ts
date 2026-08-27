import { Payment } from '@modules/payment/domain/models/payment.aggregate';
import { Money } from '@shared/domain/value-object/money.vo';
import { PaymentStatus } from '@modules/payment/domain/enums/payment-status.enum';
import { createTestPayment } from '@shared/testing/factories/payment.factory';
import { PaymentTransaction } from '@modules/payment/domain/models/entities/payment-transaction.entity';
import { PaymentTransactionType, ManualPaymentMethodType } from '@shared/domain/enums/prisma-enums';

describe('Payment Aggregate', () => {
  describe('Manual Payment Flow', () => {
    it('should stay in PENDING when requested', () => {
      const payment = createTestPayment({
        amount: Money.fromDecimal(100, 'EGP')
      });
      
      payment.requestManualPayment('admin-1', new Date(), 'ORD-001');
      
      expect(payment.status).toBe(PaymentStatus.PENDING);
      expect(payment.manualPaymentRequestedAt).toBeDefined();
    });

    it('should transition to DEPOSIT_SUBMITTED', () => {
      const payment = createTestPayment();
      payment.requestManualPayment('admin-1', new Date(), 'ORD-001');
      
      const transaction = PaymentTransaction.create({
        paymentId: payment.id.toString(),
        type: PaymentTransactionType.DEPOSIT,
        method: ManualPaymentMethodType.INSTAPAY,
        instapayAddress: 'test@instapay',
        screenshotUrls: ['https://example.com/screenshot.png'],
      });
      payment.submitManualPayment(transaction);
      
      expect(payment.status).toBe(PaymentStatus.DEPOSIT_SUBMITTED);
    });

    it('should transition from DEPOSIT_SUBMITTED to DEPOSIT_CONFIRMED and auto-capture', () => {
      const amount = Money.fromDecimal(100, 'EGP');
      const payment = createTestPayment({ amount });
      payment.requestManualPayment('admin-1', new Date(), 'ORD-001');
      
      const transaction = PaymentTransaction.create({
        paymentId: payment.id.toString(),
        type: PaymentTransactionType.DEPOSIT,
        method: ManualPaymentMethodType.INSTAPAY,
        instapayAddress: 'test@instapay',
        screenshotUrls: ['https://example.com/screenshot.png'],
      });
      payment.submitManualPayment(transaction);
      
      payment.confirmManualPayment('admin-confirm');
      
      expect(payment.status).toBe(PaymentStatus.DEPOSIT_CONFIRMED);
      expect(payment.manualPaymentConfirmedAt).toBeDefined();
      expect(payment.manualPaymentConfirmedBy).toBe('admin-confirm');
      expect(payment.capturedAmount.equals(amount)).toBe(true);
    });

    it('should transition from DEPOSIT_SUBMITTED to DEPOSIT_REJECTED', () => {
      const payment = createTestPayment();
      payment.requestManualPayment('admin-1', new Date(), 'ORD-001');
      
      const transaction = PaymentTransaction.create({
        paymentId: payment.id.toString(),
        type: PaymentTransactionType.DEPOSIT,
        method: ManualPaymentMethodType.INSTAPAY,
        instapayAddress: 'test@instapay',
        screenshotUrls: ['https://example.com/screenshot.png'],
      });
      payment.submitManualPayment(transaction);
      
      payment.rejectManualPayment({
        reason: 'Invalid screenshot',
        adminId: 'admin-reject',
      });
      
      expect(payment.status).toBe(PaymentStatus.DEPOSIT_REJECTED);
      expect(payment.manualPaymentRejectedAt).toBeDefined();
      expect(payment.manualPaymentRejectionReason).toBe('Invalid screenshot');
    });

    it('should throw error if confirming from wrong status', () => {
      const payment = createTestPayment();
      expect(() => payment.confirmManualPayment('admin-1')).toThrow();
    });

    it('should throw error when creating BANK_TRANSFER transaction without senderName', () => {
      const payment = createTestPayment();
      expect(() => PaymentTransaction.create({
        paymentId: payment.id.toString(),
        type: PaymentTransactionType.DEPOSIT,
        method: ManualPaymentMethodType.BANK_TRANSFER,
        screenshotUrls: ['https://example.com/screenshot.png'],
      })).toThrow('senderName is required for BANK_TRANSFER');
    });

    it('should successfully create BANK_TRANSFER transaction with senderName', () => {
      const payment = createTestPayment();
      const transaction = PaymentTransaction.create({
        paymentId: payment.id.toString(),
        type: PaymentTransactionType.DEPOSIT,
        method: ManualPaymentMethodType.BANK_TRANSFER,
        senderName: 'Jane Doe',
        screenshotUrls: ['https://example.com/screenshot.png'],
      });
      expect(transaction.senderName).toBe('Jane Doe');
      expect(transaction.method).toBe(ManualPaymentMethodType.BANK_TRANSFER);
    });
  });

  describe('Void and Fail', () => {
    it('should void a payment to DEPOSIT_REJECTED', () => {
      const payment = createTestPayment();
      payment.void('Order cancelled', 'system');
      expect(payment.status).toBe(PaymentStatus.DEPOSIT_REJECTED);
    });

    it('should fail a payment to DEPOSIT_REJECTED', () => {
      const payment = createTestPayment();
      payment.fail('ERR001', 'Generic error', 'system');
      expect(payment.status).toBe(PaymentStatus.DEPOSIT_REJECTED);
    });
  });
});
