import { Injectable } from '@nestjs/common';

import { NotificationTemplateNotFoundException } from '../../domain/exceptions/notification.exceptions';

import { INotificationTemplateRepository } from '../../domain/contracts/notification-template.repository.interface';
import { NotificationTemplate } from '../../domain/aggregates/notification-template.aggregate';
import { TemplateId } from '../../domain/aggregates/value-objects/template-id.vo';
import { UpdateNotificationTemplateCommand } from '../commands/update-template.command';

@Injectable()
export class UpdateNotificationTemplateUseCase {
  constructor(private readonly templateRepo: INotificationTemplateRepository) {}

  async execute(
    id: string,
    command: UpdateNotificationTemplateCommand,
  ): Promise<NotificationTemplate> {
    const template = await this.templateRepo.findById(TemplateId.fromString(id));
    if (!template) {
      throw new NotificationTemplateNotFoundException({ id });
    }

    template.update({
      name: command.name,
      priority: command.priority,
      channels: command.channels ? [...command.channels] : undefined,
      isMandatory: command.isMandatory,
    });

    if (command.translations) {
      for (const t of command.translations) {
        template.updateTranslation(t.locale, t.title, t.body);
      }
    }

    await this.templateRepo.save(template);
    return template;
  }
}


