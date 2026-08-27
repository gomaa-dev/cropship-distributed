import { InAppNotification } from '../../domain/aggregates/in-app-notification.entity';
import { InAppNotificationDto } from '@shared/dtos/notification/in-app-notification.dto';

export class InAppNotificationDtoMapper {
  static toDto(domain: InAppNotification): InAppNotificationDto {
    return {
      id: domain.id.toString(),
      userId: domain.userId.value,
      dispatchId: domain.dispatchId.toString(),
      eventCode: domain.eventCode,
      category: domain.category,
      title: domain.title,
      body: domain.body,
      actionUrl: domain.actionUrl,
      isRead: domain.isRead,
      readAt: domain.readAt,
      createdAt: domain.createdAt,
      expiresAt: domain.expiresAt,
    };
  }
}
