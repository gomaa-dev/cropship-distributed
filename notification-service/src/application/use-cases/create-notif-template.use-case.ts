import { Injectable } from '@nestjs/common';

import { INotificationNotificationTemplateReadRepository } from '../../domain/contracts/notification-template.read.repository.interface';
import { INotificationTemplateRepository } from '../../domain/contracts/notification-template.repository.interface';
import { TemplateExistsException } from '../../domain/exceptions/notification.exceptions';
import { NotificationTemplate } from '../../domain/aggregates/notification-template.aggregate';
import { CreateNotificationTemplateCommand } from '../commands/create-template.command';

@Injectable()
export class CreateNotificationTemplateUseCase {
  constructor(
    private readonly templateRepo: INotificationTemplateRepository,
    private readonly templateReadRepo: INotificationNotificationTemplateReadRepository,
  ) {}

  async execute(command: CreateNotificationTemplateCommand): Promise<NotificationTemplate> {
    const exists = await this.templateReadRepo.existsByEventCode(command.eventCode);
    if (exists) {
      throw new TemplateExistsException({ eventCode: command.eventCode });
    }

    const template = NotificationTemplate.create({
      name: command.name,
      eventCode: command.eventCode,
      translations: command.translations,
      priority: command.priority,
      channels: command.channels ? [...command.channels] : null,
      isMandatory: command.isMandatory,
      isActive: true,
    });
    await this.templateRepo.save(template);
    return template;
  }
}


