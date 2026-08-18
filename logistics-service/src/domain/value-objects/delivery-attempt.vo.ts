export interface DeliveryAttemptProps {
  attemptNumber: number;
  timestamp: Date;
  outcome: 'SUCCESS' | 'FAILED';
  failureReason?: string | null;
  notes?: string | null;
}

import { InvalidAttemptNumberException } from '../exceptions/logistics.exceptions';

export class DeliveryAttempt {
  private constructor(private readonly props: DeliveryAttemptProps) {
    if (props.attemptNumber <= 0) {
      throw new InvalidAttemptNumberException({
        message: 'Attempt number must be positive',
        attemptNumber: props.attemptNumber,
      });
    }
  }

  static create(props: DeliveryAttemptProps): DeliveryAttempt {
    return new DeliveryAttempt(props);
  }

  get attemptNumber(): number { return this.props.attemptNumber; }
  get timestamp(): Date { return this.props.timestamp; }
  get outcome(): 'SUCCESS' | 'FAILED' { return this.props.outcome; }
  get failureReason(): string | null | undefined { return this.props.failureReason; }
  get notes(): string | null | undefined { return this.props.notes; }

  toObject(): DeliveryAttemptProps {
    return { ...this.props };
  }

  toPersistence(): any {
    return {
      attemptNumber: this.props.attemptNumber,
      timestamp: this.props.timestamp,
      outcome: this.props.outcome,
      failureReason: this.props.failureReason,
      notes: this.props.notes,
    };
  }
}