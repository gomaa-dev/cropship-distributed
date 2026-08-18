import { NotificationTemplateTranslation } from '../../../domain/aggregates/notification-template-translation.entity';
import { TemplateId } from '../../../domain/aggregates/value-objects/template-id.vo';

export interface NotificationTemplateTranslationPersistenceProps {
  id: string;
  templateId: string;
  locale: string;
  title: string;
  body: string;
  createdAt: Date;
  updatedAt: Date;
}

export class NotificationTemplateTranslationPersistenceMapper {
  static toDomain(raw: any): NotificationTemplateTranslation {
    return NotificationTemplateTranslation.rehydrate({
      id: raw.id,
      templateId: TemplateId.fromString(raw.templateId),
      locale: raw.locale,
      title: raw.title,
      body: raw.body,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
    });
  }

  static toPersistence(domain: NotificationTemplateTranslation): NotificationTemplateTranslationPersistenceProps {
    return {
      id: domain.id,
      templateId: domain.templateId.toString(),
      locale: domain.locale,
      title: domain.title,
      body: domain.body,
      createdAt: domain.createdAt,
      updatedAt: domain.updatedAt,
    };
  }
}

