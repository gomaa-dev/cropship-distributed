import { Logger } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { NotificationTemplateEntitySchema } from 'generated/zod';

import { PrismaUtil } from '@shared/common/utils/pagination/utils/prisma.util';
import { NotificationPriority } from '@shared/domain/enums';

import { NotificationTemplate } from '../../../domain/aggregates/notification-template.aggregate';
import { TemplateId } from '../../../domain/aggregates/value-objects/template-id.vo';
import {
  NotificationTemplateTranslationPersistenceMapper,
  NotificationTemplateTranslationPersistenceProps,
} from './notification-template-translation-persistence.mapper';

export interface NotificationTemplatePersistenceProps {
  id: string;
  name: string;
  eventCode: string;
  priority: NotificationPriority;
  channels: Prisma.InputJsonValue | null;
  category: string | null;
  actionUrlPattern: string | null;
  isMandatory: boolean;
  isActive: boolean;
  version: number;
  createdAt: Date;
  updatedAt: Date;
  translations: NotificationTemplateTranslationPersistenceProps[];
}

export class NotificationTemplatePersistenceMapper {
  private static readonly logger = new Logger(NotificationTemplatePersistenceMapper.name);

  static toDomain(raw: any): NotificationTemplate | null {
    try {
      const validated = NotificationTemplateEntitySchema.parse(raw);

      return NotificationTemplate.rehydrate({
        id: TemplateId.fromString(validated.id),
        name: validated.name,
        eventCode: validated.eventCode,
        priority: validated.priority as NotificationPriority,
        channels: (Array.isArray(validated.channels) ? validated.channels : null) as
          | string[]
          | null,
        category: validated.category,
        actionUrlPattern: validated.actionUrlPattern,
        isMandatory: validated.isMandatory,
        isActive: validated.isActive,
        version: validated.version,
        createdAt: validated.createdAt,
        updatedAt: validated.updatedAt,
        translations: (raw.translations || []).map((t: any) =>
          NotificationTemplateTranslationPersistenceMapper.toDomain(t),
        ),
      });
    } catch (error) {
      this.logger.warn(
        {
          raw,
          err: error instanceof Error ? error : new Error(String(error)),
        },
        'Failed to hydrate NotificationTemplate domain entity',
      );
      return null;
    }
  }

  static toPersistence(domain: NotificationTemplate): NotificationTemplatePersistenceProps {
    return {
      id: domain.id.toString(),
      name: domain.name,
      eventCode: domain.eventCode,
      priority: domain.priority,
      channels: domain.channels ? PrismaUtil.jsonArray([...domain.channels]) : null,
      category: domain.category,
      actionUrlPattern: domain.actionUrlPattern,
      isMandatory: domain.isMandatory,
      isActive: domain.isActive,
      version: domain.version,
      createdAt: domain.createdAt,
      updatedAt: domain.updatedAt,
      translations: domain.translations.map((t) =>
        NotificationTemplateTranslationPersistenceMapper.toPersistence(t),
      ),
    };
  }
}

