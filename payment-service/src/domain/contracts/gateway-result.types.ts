export interface GatewayAuthorizationResult {
  success: boolean;
  transactionId: string | null;
  authCode: string | null;
  errorCode: string | null;
  errorMessage: string | null;
  fraudScore: number | null;
}

export interface GatewayCaptureResult {
  success: boolean;
  transactionId: string;
  errorCode: string | null;
  errorMessage: string | null;
}

export interface GatewayRefundResult {
  success: boolean;
  refundId: string | null;
  errorCode: string | null;
  errorMessage: string | null;
}

export interface GatewayVoidResult {
  success: boolean;
  errorCode: string | null;
  errorMessage: string | null;
}

export interface CardDetails {
  number: string;
  expiryMonth: number;
  expiryYear: number;
  cvc: string;
  holderName: string;
}
