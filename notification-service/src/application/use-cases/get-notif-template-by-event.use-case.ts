import { Injectable } from '@nestjs/common';

import { NotificationTemplateNotFoundException } from '../../domain/exceptions/notification.exceptions';

import { INotificationNotificationTemplateReadRepository } from '../../domain/contracts/notification-template.read.repository.interface';
import { NotificationTemplateProps } from '../../domain/aggregates/notification-template.aggregate';

@Injectable()
export class GetTemplateByEventUseCase {
  constructor(private readonly templateReadRepo: INotificationNotificationTemplateReadRepository) {}

  async execute(eventCode: string): Promise<NotificationTemplateProps> {
    const template = await this.templateReadRepo.findByEventCode(eventCode);
    if (!template) {
      throw new NotificationTemplateNotFoundException({ eventCode });
    }
    return template;
  }
}



