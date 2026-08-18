import * as crypto from 'crypto';
import { GatewayResponse } from '../value-objects/gateway-response.vo';

export interface PaymentAuditEntryProps {
  id: string;
  previousStatus: string | null;
  newStatus: string;
  gatewayRequest: Record<string, any> | null;
  gatewayResponse: GatewayResponse | null;
  actorId: string | null;
  actorType: string;
  createdAt: Date;
}

export class PaymentAuditEntry {
  private constructor(private readonly _props: PaymentAuditEntryProps) {}

  static create(props: Omit<PaymentAuditEntryProps, 'id' | 'createdAt'>): PaymentAuditEntry {
    return new PaymentAuditEntry({
      ...props,
      id: crypto.randomUUID(),
      createdAt: new Date(),
    });
  }

  static rehydrate(props: PaymentAuditEntryProps): PaymentAuditEntry {
    return new PaymentAuditEntry(props);
  }

  get id(): string { return this._props.id; }
  get previousStatus(): string | null { return this._props.previousStatus; }
  get newStatus(): string { return this._props.newStatus; }
  get gatewayRequest(): Record<string, any> | null { return this._props.gatewayRequest; }
  get gatewayResponse(): GatewayResponse | null { return this._props.gatewayResponse; }
  get actorId(): string | null { return this._props.actorId; }
  get actorType(): string { return this._props.actorType; }
  get createdAt(): Date { return this._props.createdAt; }

  toObject(): PaymentAuditEntryProps {
    return { ...this._props };
  }

  toPersistence(): any {
    return {
      ...this._props,
    };
  }
}
