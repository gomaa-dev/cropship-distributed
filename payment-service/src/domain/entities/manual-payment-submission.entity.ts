import { Money } from '@shared/domain/value-object/money.vo';

export interface ManualPaymentSubmissionProps {
  id: string;
  paymentId: string;
  type: string;
  method: string;
  amount: Money;
  walletPhone?: string | null;
  screenshotUrls?: string[];
  status: string;
  submittedAt: Date;
  processedAt?: Date | null;
  processedBy?: string | null;
  rejectReason?: string | null;
}

export class ManualPaymentSubmission {
  public readonly id: string;
  public readonly paymentId: string;
  public readonly type: string;
  public readonly method: string;
  public readonly amount: Money;
  public readonly walletPhone: string | null;
  public readonly screenshotUrls: string[];
  public readonly status: string;
  public readonly submittedAt: Date;
  public readonly processedAt: Date | null;
  public readonly processedBy: string | null;
  public readonly rejectReason: string | null;

  constructor(props: ManualPaymentSubmissionProps) {
    this.id = props.id;
    this.paymentId = props.paymentId;
    this.type = props.type;
    this.method = props.method;
    this.amount = props.amount;
    this.walletPhone = props.walletPhone ?? null;
    this.screenshotUrls = props.screenshotUrls ?? [];
    this.status = props.status;
    this.submittedAt = props.submittedAt;
    this.processedAt = props.processedAt ?? null;
    this.processedBy = props.processedBy ?? null;
    this.rejectReason = props.rejectReason ?? null;
  }
}

