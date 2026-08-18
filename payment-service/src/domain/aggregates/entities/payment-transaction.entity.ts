import * as crypto from 'crypto';
import { ManualPaymentMethodType, PaymentTransactionType } from '../../enums/prisma-enums';

export interface PaymentTransactionProps {
  id: string;
  paymentId: string;
  type: PaymentTransactionType;
  method: ManualPaymentMethodType;
  walletPhone?: string | null;
  instapayAddress?: string | null;
  senderName?: string | null;
  screenshotUrls: string[];
  reference?: string | null;
  submittedAt: Date;
}

export class PaymentTransaction {
  private constructor(private readonly _props: PaymentTransactionProps) {}

  static create(props: {
    paymentId: string;
    type: PaymentTransactionType;
    method: ManualPaymentMethodType;
    walletPhone?: string | null;
    instapayAddress?: string | null;
    senderName?: string | null;
    screenshotUrls: string[];
    reference?: string | null;
  }): PaymentTransaction {
    const walletMethods = [
      ManualPaymentMethodType.VODAFONE_CASH,
      ManualPaymentMethodType.ORANGE_MONEY,
      ManualPaymentMethodType.ETISALAT_CASH,
    ];

    if (walletMethods.includes(props.method) && !props.walletPhone) {
      throw new Error(`walletPhone is required for ${props.method}`);
    }

    if (props.method === ManualPaymentMethodType.INSTAPAY) {
      if (!props.instapayAddress) {
        throw new Error('instapayAddress is required for INSTAPAY');
      }
    }

    if (props.method === ManualPaymentMethodType.BANK_TRANSFER) {
      if (!props.senderName) {
        throw new Error('senderName is required for BANK_TRANSFER');
      }
    }

    return new PaymentTransaction({
      ...props,
      id: crypto.randomUUID(),
      submittedAt: new Date(),
    });
  }

  static rehydrate(props: PaymentTransactionProps): PaymentTransaction {
    return new PaymentTransaction(props);
  }

  get id(): string { return this._props.id; }
  get paymentId(): string { return this._props.paymentId; }
  get type(): PaymentTransactionType { return this._props.type; }
  get method(): ManualPaymentMethodType { return this._props.method; }
  get walletPhone(): string | null | undefined { return this._props.walletPhone; }
  get instapayAddress(): string | null | undefined { return this._props.instapayAddress; }
  get senderName(): string | null | undefined { return this._props.senderName; }
  get screenshotUrls(): string[] { return this._props.screenshotUrls; }
  get reference(): string | null | undefined { return this._props.reference; }
  get submittedAt(): Date { return this._props.submittedAt; }


  toObject(): PaymentTransactionProps {
    return { ...this._props };
  }

  toPersistence(): any {
    return {
      ...this._props,
    };
  }
}
