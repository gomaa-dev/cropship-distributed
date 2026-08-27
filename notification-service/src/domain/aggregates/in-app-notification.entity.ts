import { UserId } from '@shared/domain/value-object/user-id.vo';
import { DispatchId } from './value-objects/dispatch-id.vo';
import { InAppNotificationId } from './value-objects/in-app-notification-id.vo';

export interface InAppNotificationProps {
  id: InAppNotificationId;
  userId: UserId;
  dispatchId: DispatchId;
  eventCode: string;
  category: string;
  aggregateId: string | null;
  title: string;
  body: string;
  actionUrl: string | null;
  isRead: boolean;
  readAt: Date | null;
  dismissedAt: Date | null;
  expiresAt: Date;
  createdAt: Date;
}

export class InAppNotification {
  private _props: InAppNotificationProps;

  private constructor(props: InAppNotificationProps) {
    this._props = props;
  }

  static create(props: {
    userId: UserId;
    dispatchId: DispatchId;
    eventCode: string;
    category: string;
    aggregateId: string | null;
    title: string;
    body: string;
    actionUrl: string | null;
    ttlDays?: number;
  }): InAppNotification {
    const now = new Date();
    const ttl = props.ttlDays ?? 90;
    const expiresAt = new Date(now.getTime() + ttl * 24 * 60 * 60 * 1000);

    return new InAppNotification({
      id: InAppNotificationId.create(),
      userId: props.userId,
      dispatchId: props.dispatchId,
      eventCode: props.eventCode,
      category: props.category,
      aggregateId: props.aggregateId,
      title: props.title,
      body: props.body,
      actionUrl: props.actionUrl,
      isRead: false,
      readAt: null,
      dismissedAt: null,
      expiresAt,
      createdAt: now,
    });
  }

  static rehydrate(props: InAppNotificationProps): InAppNotification {
    return new InAppNotification(props);
  }

  markAsRead(): void {
    if (!this._props.isRead) {
      this._props.isRead = true;
      this._props.readAt = new Date();
    }
  }

  dismiss(): void {
    if (this._props.dismissedAt === null) {
      this._props.dismissedAt = new Date();
    }
  }

  isExpired(): boolean {
    return new Date() > this._props.expiresAt;
  }

  isVisible(): boolean {
    return !this.isExpired() && this._props.dismissedAt === null;
  }

  // Getters
  get id(): InAppNotificationId {
    return this._props.id;
  }

  get userId(): UserId {
    return this._props.userId;
  }

  get dispatchId(): DispatchId {
    return this._props.dispatchId;
  }

  get eventCode(): string {
    return this._props.eventCode;
  }

  get category(): string {
    return this._props.category;
  }

  get aggregateId(): string | null {
    return this._props.aggregateId;
  }

  get title(): string {
    return this._props.title;
  }

  get body(): string {
    return this._props.body;
  }

  get actionUrl(): string | null {
    return this._props.actionUrl;
  }

  get isRead(): boolean {
    return this._props.isRead;
  }

  get readAt(): Date | null {
    return this._props.readAt;
  }

  get dismissedAt(): Date | null {
    return this._props.dismissedAt;
  }

  get expiresAt(): Date {
    return this._props.expiresAt;
  }

  get createdAt(): Date {
    return this._props.createdAt;
  }

  toObject(): InAppNotificationProps {
    return { ...this._props };
  }
}

