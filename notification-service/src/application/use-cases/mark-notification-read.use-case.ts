import { Injectable } from '@nestjs/common';

import { NotificationForbiddenException, NotificationNotFoundException } from '../../domain/exceptions/notification.exceptions';

import { IInAppNotificationRepository } from '../../domain/contracts/in-app-notification.repository.interface';
import { InAppNotificationId } from '../../domain/aggregates/value-objects/in-app-notification-id.vo';

@Injectable()
export class MarkNotificationReadUseCase {
  constructor(private readonly repository: IInAppNotificationRepository) {}

  async execute(id: string, userId: string): Promise<void> {
    const notification = await this.repository.findById(InAppNotificationId.fromString(id));

    if (!notification) {
      throw new NotificationNotFoundException({ id });
    }

    if (notification.userId.value !== userId) {
      throw new NotificationForbiddenException({ notificationId: id, userId });
    }

    notification.markAsRead();
    await this.repository.save(notification);
  }
}


