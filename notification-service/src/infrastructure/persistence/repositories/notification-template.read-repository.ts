import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';

import { NotificationPriority } from '@shared/domain/enums';
import { PrismaService } from '@shared/modules/database/prisma.service';

import {
  FindAllTemplatesOptions,
  FindAllTemplatesResult,
  INotificationTemplateReadRepository,
} from '../../../domain/contracts/notification-template.read-repository.interface';
import { NotificationTemplateProps } from '../../../domain/aggregates/notification-template.aggregate';
import { TemplateId } from '../../../domain/aggregates/value-objects/template-id.vo';

@Injectable()
export class NotificationTemplateReadRepository implements INotificationTemplateReadRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<NotificationTemplateProps | null> {
    const raw = await this.prisma.notificationTemplateEntity.findUnique({
      where: { id },
      include: { translations: true },
    });

    if (!raw) return null;

    return this.mapToDto(raw);
  }

  async findByEventCode(eventCode: string): Promise<NotificationTemplateProps | null> {
    const raw = await this.prisma.notificationTemplateEntity.findUnique({
      where: { eventCode },
      include: { translations: true },
    });

    if (!raw) return null;

    return this.mapToDto(raw);
  }

  async findAll(options?: FindAllTemplatesOptions): Promise<FindAllTemplatesResult> {
    const where: Prisma.NotificationTemplateEntityWhereInput = {};
    if (options?.isActive !== undefined) where.isActive = options.isActive;
    if (options?.channels && options.channels.length > 0) {
      where.channels = { path: '$', array_contains: options.channels } as any;
    }

    const [rawTemplates, total] = await Promise.all([
      this.prisma.notificationTemplateEntity.findMany({
        where,
        select: {
          id: true,
          name: true,
          eventCode: true,
          isActive: true,
          isMandatory: true,
          priority: true,
          createdAt: true,
          channels: true,
          translations: {
            select: {
              locale: true,
              body: true,
              title: true,
            },
          },
        },
        skip: options?.skip,
        take: options?.take,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.notificationTemplateEntity.count({ where }),
    ]);

    const templates = rawTemplates.map((raw) => {
      const enTranslation = raw.translations.find((t) => t.locale === 'en') || raw.translations[0];
      return {
        id: raw.id,
        name: raw.name,
        eventCode: raw.eventCode,
        isActive: raw.isActive,
        isMandatory: raw.isMandatory,
        priority: raw.priority,
        createdAt: raw.createdAt,
        channels: (Array.isArray(raw.channels) ? raw.channels : null) as string[] | null,
        body: enTranslation?.body || '',
      };
    });

    return {
      templates: templates as any,
      total,
    };
  }

  async existsByEventCode(eventCode: string): Promise<boolean> {
    const count = await this.prisma.notificationTemplateEntity.count({
      where: { eventCode },
    });
    return count > 0;
  }

  private mapToDto(raw: any): NotificationTemplateProps {
    return {
      id: TemplateId.fromString(raw.id),
      name: raw.name,
      eventCode: raw.eventCode,
      priority: raw.priority as NotificationPriority,
      channels: (Array.isArray(raw.channels) ? raw.channels : null) as string[] | null,
      category: raw.category,
      actionUrlPattern: raw.actionUrlPattern,
      isMandatory: raw.isMandatory,
      isActive: raw.isActive,
      version: raw.version,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
      translations: (raw.translations || []).map((t: any) => ({
        id: t.id,
        templateId: TemplateId.fromString(t.templateId),
        locale: t.locale,
        title: t.title,
        body: t.body,
        createdAt: t.createdAt,
        updatedAt: t.updatedAt,
      })),
    };
  }
}

