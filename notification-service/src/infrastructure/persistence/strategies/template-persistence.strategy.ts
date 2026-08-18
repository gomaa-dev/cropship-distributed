import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';

import { PrismaUtil } from '@shared/common/utils/pagination/utils/prisma.util';

import {
  NotificationTemplate,
  NotificationTemplateProps,
} from '../../../domain/aggregates/notification-template.aggregate';
import {
  NotificationTemplatePersistenceMapper,
  NotificationTemplatePersistenceProps,
} from '../mappers/template-persistence.mapper';

@Injectable()
export class NotificationTemplatePersistenceStrategy extends BasePersistenceStrategy<
  NotificationTemplate,
  NotificationTemplateProps,
  NotificationTemplatePersistenceProps,
  Prisma.NotificationTemplateEntityCreateInput,
  Prisma.NotificationTemplateEntityUpdateInput
> {
  toPrismaCreate(domain: NotificationTemplate): Prisma.NotificationTemplateEntityCreateInput {
    const props = NotificationTemplatePersistenceMapper.toPersistence(domain);
    return {
      id: props.id,
      name: props.name,
      eventCode: props.eventCode,
      priority: props.priority,
      channels: PrismaUtil.jsonField(props.channels),
      category: props.category,
      actionUrlPattern: props.actionUrlPattern,
      isMandatory: props.isMandatory,
      isActive: props.isActive,
      version: props.version,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
      translations: {
        create: props.translations,
      },
    };
  }

  toPrismaUpdateWithDiff(
    domain: NotificationTemplate,
    original: NotificationTemplatePersistenceProps,
    existingTranslationIds: string[],
  ): Prisma.NotificationTemplateEntityUpdateInput {
    const current = NotificationTemplatePersistenceMapper.toPersistence(domain);

    const diff = this.computeDiff(original, current, {
      immutableFields: ['id', 'eventCode', 'createdAt', 'version'],
      excludeFields: ['translations'],
    });

    const translationsDelta = this.computeArrayDelta(
      existingTranslationIds,
      current.translations as any,
    );

    const { channels, ...primitiveFields } = diff;

    // Build update input with proper types
    const updateInput: Prisma.NotificationTemplateEntityUpdateInput = {
      ...primitiveFields,
      updatedAt: new Date(),
      translations: {
        ...(translationsDelta.toDelete.length > 0 && {
          deleteMany: { id: { in: translationsDelta.toDelete } },
        }),
        ...(translationsDelta.toCreate.length > 0 && {
          create: translationsDelta.toCreate as any,
        }),
        ...(translationsDelta.toUpdate.length > 0 && {
          update: (translationsDelta.toUpdate as any[]).map((t) => ({
            where: { id: t.id },
            data: {
              ...t,
              id: undefined, // Protect PK
              templateId: undefined, // Immutable
            },
          })),
        }),
      },
    };

    // Add JSON fields only if they changed
    if (channels !== undefined) {
      updateInput.channels = channels as Prisma.InputJsonValue;
    }

    return updateInput;
  }
}



