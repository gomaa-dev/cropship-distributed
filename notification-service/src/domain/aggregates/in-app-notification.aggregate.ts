// @ts-nocheck
import { BaseAggregateRoot } from '../../shared/domain/base/aggregate-root.base';

export interface InAppNotificationProps {
  id: string;
  userId: string;
  dispatchId: string;
  eventCode: string;
  category: string;
  aggregateId: string;
  title: string;
  body: string;
  actionUrl?: string;
  isRead: boolean;
  readAt?: Date;
  dismissedAt?: Date;
  expiresAt?: Date;
  createdAt: Date;
}
export class InAppNotification extends BaseAggregateRoot<InAppNotificationProps> {
  public id: string;
  public userId: string;
  public dispatchId: string;
  public eventCode: string;
  public category: string;
  public aggregateId: string;
  public title: string;
  public body: string;
  public actionUrl?: string;
  public isRead: boolean;
  public readAt?: Date;
  public dismissedAt?: Date;
  public expiresAt?: Date;
  public createdAt: Date;
  constructor(props: InAppNotificationProps) {
    super();
    Object.assign(this, props);
  }
  public getOriginalState(): InAppNotificationProps { return { ...this }; }
}
