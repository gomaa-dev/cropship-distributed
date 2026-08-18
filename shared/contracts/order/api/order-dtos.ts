export type PaymentMethod = 'CREDIT_CARD' | 'CASH_ON_DELIVERY' | 'WALLET' | 'BANK_TRANSFER';
export interface OrderListResponseDto { items: any[]; total: number; page: number; limit: number; }


export interface ConfirmOrderRequestDto {
  readonly orderId: string;
  readonly actorId: string | null;
  readonly paymentMethod?: PaymentMethod;
  readonly depositPercentage?: number;
}

export interface CancelOrderRequestDto {
  readonly orderId: string;
  readonly reason: string;
  readonly actorId: string | null;
}

export interface ApproveRefundRequestRequestDto {
  readonly refundRequestId: string;
  readonly adminId: string;
  readonly notes?: string;
  readonly restockingFee?: bigint;
}

export interface RejectRefundRequestRequestDto {
  readonly refundRequestId: string;
  readonly adminId: string;
  readonly reason: string;
  readonly notes?: string;
}

export interface RetryRefundRequestDto {
  id: string;
  adminId: string;
}

export interface ShipOrderRequestDto {
  readonly orderId: string;
  readonly driverId: string;
  readonly driverPhone: string;
  readonly estimatedDelivery: Date | null;
  readonly actorId: string | null;
}

export interface ProcessOrderRequestDto {
  orderId: string;
  actorId?: string;
}

export interface DeliverOrderRequestDto {
  readonly orderId: string;
  readonly actorId: string | null;
}




