import { DeliveryAttemptStatus, NotificationChannel } from '@shared/domain/enums';
import { NotificationInvalidStateException } from '../exceptions/notification.exceptions';
import { DispatchId } from '../aggregates/value-objects/dispatch-id.vo';

export interface ChannelDeliveryAttemptProps {
  id: string;
  dispatchId: DispatchId;
  channel: NotificationChannel;
  status: DeliveryAttemptStatus;
  attemptCount: number;
  providerMessageId: string | null;
  errorCode: string | null;
  errorMessage: string | null;
  lastAttemptAt: Date | null;
  deliveredAt: Date | null;
}

export interface CreateChannelDeliveryAttemptCommand {
  dispatchId: DispatchId;
  channel: NotificationChannel;
}

export class ChannelDeliveryAttempt {
  private _props: ChannelDeliveryAttemptProps;

  private constructor(props: ChannelDeliveryAttemptProps) {
    this._props = props;
  }

  static create(command: CreateChannelDeliveryAttemptCommand): ChannelDeliveryAttempt {
    return new ChannelDeliveryAttempt({
      dispatchId: command.dispatchId,
      channel: command.channel,
      id: crypto.randomUUID(),
      status: DeliveryAttemptStatus.QUEUED,
      attemptCount: 0,
      providerMessageId: null,
      errorCode: null,
      errorMessage: null,
      lastAttemptAt: null,
      deliveredAt: null,
    });
  }

  static rehydrate(props: ChannelDeliveryAttemptProps): ChannelDeliveryAttempt {
    return new ChannelDeliveryAttempt(props);
  }

  // Business Logic
  markAsSent(providerMessageId: string): void {
    if (
      this._props.status !== DeliveryAttemptStatus.QUEUED &&
      this._props.status !== DeliveryAttemptStatus.FAILED
    ) {
      throw new NotificationInvalidStateException({
        message: `Cannot mark as sent from status: ${this._props.status}`,
      });
    }
    this._props.status = DeliveryAttemptStatus.SENT;
    this._props.providerMessageId = providerMessageId;
    this._props.lastAttemptAt = new Date();
    this._props.attemptCount += 1;
  }

  markAsDelivered(): void {
    if (this._props.status !== DeliveryAttemptStatus.SENT) {
      throw new NotificationInvalidStateException({
        message: `Cannot mark as delivered from status: ${this._props.status}`,
      });
    }
    this._props.status = DeliveryAttemptStatus.DELIVERED;
    this._props.deliveredAt = new Date();
  }

  markAsRead(): void {
    if (this._props.status === DeliveryAttemptStatus.READ) return;
    this._props.status = DeliveryAttemptStatus.READ;
  }

  markAsFailed(errorCode: string, errorMessage: string): void {
    if (this._props.status === DeliveryAttemptStatus.DELIVERED) {
      throw new NotificationInvalidStateException({
        message: 'Cannot mark as failed after it was delivered',
      });
    }
    this._props.status = DeliveryAttemptStatus.FAILED;
    this._props.errorCode = errorCode;
    this._props.errorMessage = errorMessage;
    this._props.lastAttemptAt = new Date();
    this._props.attemptCount += 1;
  }

  markAsSkipped(reason: string): void {
    if (this._props.status !== DeliveryAttemptStatus.QUEUED) {
      throw new NotificationInvalidStateException({
        message: `Cannot skip after processing has started. Current status: ${this._props.status}`,
      });
    }
    this._props.status = DeliveryAttemptStatus.SKIPPED;
    this._props.errorMessage = reason;
  }

  incrementAttempt(): void {
    this._props.attemptCount += 1;
    this._props.lastAttemptAt = new Date();
  }

  // Getters
  get id(): string {
    return this._props.id;
  }
  get dispatchId(): DispatchId {
    return this._props.dispatchId;
  }
  get channel(): NotificationChannel {
    return this._props.channel;
  }
  get status(): DeliveryAttemptStatus {
    return this._props.status;
  }
  get attemptCount(): number {
    return this._props.attemptCount;
  }
  get providerMessageId(): string | null {
    return this._props.providerMessageId;
  }
  get errorCode(): string | null {
    return this._props.errorCode;
  }
  get errorMessage(): string | null {
    return this._props.errorMessage;
  }
  get lastAttemptAt(): Date | null {
    return this._props.lastAttemptAt ? new Date(this._props.lastAttemptAt) : null;
  }
  get deliveredAt(): Date | null {
    return this._props.deliveredAt ? new Date(this._props.deliveredAt) : null;
  }

  toObject(): ChannelDeliveryAttemptProps {
    return {
      ...this._props,
      dispatchId: this.dispatchId,
      lastAttemptAt: this._props.lastAttemptAt ? new Date(this._props.lastAttemptAt) : null,
      deliveredAt: this._props.deliveredAt ? new Date(this._props.deliveredAt) : null,
    };
  }
}
