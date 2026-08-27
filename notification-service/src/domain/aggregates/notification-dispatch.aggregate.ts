import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import { DispatchStatus, NotificationChannel, NotificationPriority } from '@shared/domain/enums';

import { DispatchId } from './value-objects/dispatch-id.vo';
import { TemplateId } from './value-objects/template-id.vo';

import { NotificationInvalidStateException } from '../exceptions/notification.exceptions';
import { ChannelDeliveryAttempt } from './channel-delivery-attempt.entity';

export interface NotificationDispatchProps {
  id: DispatchId;
  templateId: TemplateId | null;
  userId: UserId;
  eventId: string;
  aggregateId: string;
  idempotencyKey: string;
  correlationId: string;
  eventPayload: Record<string, any>;
  hydratedTitle: string | null;
  hydratedBody: string | null;
  status: DispatchStatus;
  priority: NotificationPriority;
  scheduledFor: Date | null;
  createdAt: Date;
  completedAt: Date | null;
  version: number;
  deliveryAttempts: ChannelDeliveryAttempt[];
}

export class NotificationDispatch extends BaseAggregateRoot<NotificationDispatchProps> {
  private _props: NotificationDispatchProps;

  private constructor(props: NotificationDispatchProps) {
    super();
    this._props = props;
    this.hydrateVersion(props.version);
  }

  // ==================== PERSISTENCE PROTOCOL ====================

  getOriginalState(): NotificationDispatchProps {
    return {
      ...this._props,
      deliveryAttempts: [...this._props.deliveryAttempts],
    };
  }

  // ==================== FACTORY ====================

  static create(command: {
    templateId: TemplateId | null;
    userId: UserId;
    eventId: string;
    aggregateId: string;
    idempotencyKey: string;
    correlationId: string;
    eventPayload: Record<string, any>;
    hydratedTitle: string | null;
    hydratedBody: string | null;
    priority: NotificationPriority;
    scheduledFor: Date | null;
  }): NotificationDispatch {
    return new NotificationDispatch({
      ...command,
      id: DispatchId.create(),
      status: DispatchStatus.PENDING,
      createdAt: new Date(),
      completedAt: null,
      version: 1,
      deliveryAttempts: [],
    });
  }

  static rehydrate(props: NotificationDispatchProps): NotificationDispatch {
    return new NotificationDispatch(props);
  }

  // Business Logic
  complete(): void {
    if (this._props.status === DispatchStatus.COMPLETED) return;
    if (this._props.status === DispatchStatus.FAILED) {
      throw new NotificationInvalidStateException({
        message: 'Cannot complete a failed dispatch',
      });
    }
    this._props.status = DispatchStatus.COMPLETED;
    this._props.completedAt = new Date();
  }

  fail(): void {
    if (this._props.status === DispatchStatus.COMPLETED) {
      throw new NotificationInvalidStateException({
        message: 'Cannot fail a completed dispatch',
      });
    }
    this._props.status = DispatchStatus.FAILED;
  }

  processing(): void {
    if (this._props.status !== DispatchStatus.PENDING) {
      throw new NotificationInvalidStateException({
        message: `Cannot start processing from status: ${this._props.status}`,
      });
    }
    this._props.status = DispatchStatus.PROCESSING;
  }

  addDeliveryAttempt(channel: NotificationChannel): ChannelDeliveryAttempt {
    const attempt = ChannelDeliveryAttempt.create({
      dispatchId: this.id,
      channel,
    });
    this._props.deliveryAttempts.push(attempt);
    return attempt;
  }

  hasAttempted(channel: NotificationChannel): boolean {
    return this._props.deliveryAttempts.some(
      (a) => a.channel === channel,
    );
  }

  // Getters
  override get id(): DispatchId {
    return this._props.id;
  }
  get templateId(): TemplateId | null {
    return this._props.templateId;
  }
  get userId(): UserId {
    return this._props.userId;
  }
  get eventId(): string {
    return this._props.eventId;
  }
  get aggregateId(): string {
    return this._props.aggregateId;
  }
  get idempotencyKey(): string {
    return this._props.idempotencyKey;
  }
  get correlationId(): string {
    return this._props.correlationId;
  }
  get eventPayload(): Record<string, any> {
    return { ...this._props.eventPayload };
  }
  get hydratedTitle(): string | null {
    return this._props.hydratedTitle;
  }
  get hydratedBody(): string | null {
    return this._props.hydratedBody;
  }
  get status(): DispatchStatus {
    return this._props.status;
  }
  get priority(): NotificationPriority {
    return this._props.priority;
  }
  get scheduledFor(): Date | null {
    return this._props.scheduledFor ? new Date(this._props.scheduledFor) : null;
  }
  get createdAt(): Date {
    return new Date(this._props.createdAt);
  }
  get completedAt(): Date | null {
    return this._props.completedAt ? new Date(this._props.completedAt) : null;
  }
  get deliveryAttempts(): ReadonlyArray<ChannelDeliveryAttempt> {
    return [...this._props.deliveryAttempts];
  }

  toObject(): NotificationDispatchProps {
    return {
      ...this._props,
      eventPayload: this.eventPayload,
      scheduledFor: this.scheduledFor,
      createdAt: this.createdAt,
      completedAt: this.completedAt,
      deliveryAttempts: [...this._props.deliveryAttempts],
    };
  }
}

