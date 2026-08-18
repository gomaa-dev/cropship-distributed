import { NotificationPriority } from '@shared/domain/enums';

import { NotificationTemplateListItemDto } from '../../domain/contracts/notification-template.read-repository.interface';
import {
  NotificationTemplate,
  NotificationTemplateProps,
} from '../../domain/aggregates/notification-template.aggregate';

export class NotificationTemplateTranslationDto {
  locale: string;
  title: string;
  body: string;
}

export class NotificationTemplatePublicDto {
  id: string;
  eventType: string;
  name: string;
  title: string; // Default or EN title
  body: string; // Default or EN body
  translations: NotificationTemplateTranslationDto[];
  priority: NotificationPriority;
  channels: string[];
  isMandatory: boolean;
  isActive: boolean;
  version: number;
  createdAt: Date;
  updatedAt: Date;
}

export class NotificationTemplateSummaryDto {
  id: string;
  eventType: string;
  name: string;
  isActive: boolean;
  isMandatory: boolean;
  priority: string;
  createdAt: Date;
  channels?: string[] | null;
  body?: string;
}

export class NotificationTemplateDtoMapper {
  static toPublicDto(domain: NotificationTemplate): NotificationTemplatePublicDto {
    const props = domain.toObject();
    const enTranslation = domain.getTranslation('en');

    return {
      id: props.id.toString(),
      eventType: props.eventCode,
      name: props.name,
      title: enTranslation?.title || '',
      body: enTranslation?.body || '',
      translations: props.translations.map((t) => ({
        locale: t.locale,
        title: t.title,
        body: t.body,
      })),
      priority: props.priority,
      channels: (props.channels as string[]) || [],
      isMandatory: props.isMandatory,
      isActive: props.isActive,
      version: props.version,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
    };
  }

  static toPublicDtoFromProps(props: NotificationTemplateProps): NotificationTemplatePublicDto {
    // Note: This helper might be less accurate if it doesn't have access to the full aggregate logic,
    // but we can try to find the English translation manually.
    const enTranslation =
      props.translations.find((t) => t.locale === 'en') || props.translations[0];

    return {
      id: props.id.toString(),
      eventType: props.eventCode,
      name: props.name,
      title: enTranslation?.title || '',
      body: enTranslation?.body || '',
      translations: props.translations.map((t) => ({
        locale: t.locale,
        title: t.title,
        body: t.body,
      })),
      priority: props.priority,
      channels: (props.channels as string[]) || [],
      isMandatory: props.isMandatory,
      isActive: props.isActive,
      version: props.version,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
    };
  }

  static toPublicSummaryDto(dto: NotificationTemplateListItemDto): NotificationTemplateSummaryDto {
    return {
      id: dto.id,
      eventType: dto.eventCode,
      name: dto.name,
      isActive: dto.isActive,
      isMandatory: dto.isMandatory,
      priority: dto.priority,
      createdAt: dto.createdAt,
      channels: dto.channels,
      body: dto.body,
    };
  }
}
