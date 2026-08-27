import { Money } from '@shared/../../../shared/domain/value-object/money.vo';
import { TransactionId } from '@shared/domain/value-object/transaction-id.vo';
import { PaymentToken } from '../aggregates/value-objects/payment-token.vo';
import { 
  GatewayAuthorizationResult, 
  GatewayCaptureResult, 
  GatewayRefundResult, 
  GatewayVoidResult,
  CardDetails 
} from './gateway-result.types';

export abstract class IPaymentGateway {
  abstract authorize(
    paymentToken: PaymentToken,
    amount: Money,
    idempotencyKey: string,
  ): Promise<GatewayAuthorizationResult>;
  
  abstract capture(
    transactionId: TransactionId,
    amount: Money,
  ): Promise<GatewayCaptureResult>;
  
  abstract refund(
    transactionId: TransactionId,
    amount: Money,
    reason?: string,
  ): Promise<GatewayRefundResult>;
  
  abstract void(transactionId: TransactionId): Promise<GatewayVoidResult>;
  
  abstract tokenize(cardDetails: CardDetails): Promise<PaymentToken>;
  
  abstract createCustomer(email: string, name?: string): Promise<string>;
  
  abstract createSetupIntent(customerId: string): Promise<{ clientSecret: string }>;
  
  abstract detachPaymentMethod(gatewayToken: string): Promise<void>;
  
  abstract validateWebhookSignature(payload: string, signature: string): boolean;
}




