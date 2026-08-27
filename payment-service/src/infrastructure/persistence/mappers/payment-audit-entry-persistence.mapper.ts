import { PaymentAuditEntry } from '../../../domain/aggregates/entities/payment-audit-entry.entity';
import { GatewayResponse } from '../../../domain/aggregates/value-objects/gateway-response.vo';

export interface PaymentAuditEntryPersistenceProps {
  id: string;
  paymentId?: string;
  previousStatus: string | null;
  newStatus: string;
  gatewayRequest: Record<string, any> | null;
  gatewayResponse: Record<string, any> | null;
  actorId: string | null;
  actorType: string;
  createdAt: Date;
}

export class PaymentAuditEntryPersistenceMapper {
  static toDomain(raw: any): PaymentAuditEntry {
    return PaymentAuditEntry.rehydrate({
      id: raw.id,
      previousStatus: raw.previousStatus,
      newStatus: raw.newStatus,
      gatewayRequest: raw.gatewayRequest,
      gatewayResponse: raw.gatewayResponse ? GatewayResponse.create(raw.gatewayResponse) : null,
      actorId: raw.actorId,
      actorType: raw.actorType,
      createdAt: raw.createdAt,
    });
  }

  /**
   * DOMAIN -> PERSISTENCE
   * Uses the Standardized Type Protocol: returns PersistenceProps
   */
  static toPersistence(
    entry: PaymentAuditEntry,
    paymentId?: string,
  ): PaymentAuditEntryPersistenceProps {
    return {
      id: entry.id,
      ...(paymentId && { paymentId }),
      previousStatus: entry.previousStatus,
      newStatus: entry.newStatus,
      gatewayRequest: entry.gatewayRequest,
      gatewayResponse: entry.gatewayResponse
        ? {
            transactionId: entry.gatewayResponse.transactionId,
            authCode: entry.gatewayResponse.authCode,
            errorCode: entry.gatewayResponse.errorCode,
            errorMessage: entry.gatewayResponse.errorMessage,
            fraudScore: entry.gatewayResponse.fraudScore,
          }
        : null,
      actorId: entry.actorId,
      actorType: entry.actorType,
      createdAt: entry.createdAt,
    };
  }
}


