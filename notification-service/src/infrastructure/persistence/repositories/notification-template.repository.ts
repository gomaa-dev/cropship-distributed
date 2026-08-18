import { Injectable } from '@nestjs/common';

import { BaseRepository } from '@shared/infra/persistence/base.repository';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { INotificationTemplateRepository } from '../../../domain/contracts/notification-template.repository.interface';
import {
  NotificationTemplate,
  NotificationTemplateProps,
} from '../../../domain/aggregates/notification-template.aggregate';
import { TemplateId } from '../../../domain/aggregates/value-objects/template-id.vo';
import {
  NotificationTemplatePersistenceMapper,
  NotificationTemplatePersistenceProps,
} from '../mappers/template-persistence.mapper';
import { NotificationTemplatePersistenceStrategy } from '../strategies/template-persistence.strategy';
import { NotificationTemplateCacheService } from '../services/notification-template-cache.service';

/**
 * NotificationTemplateRepository (Write Repository)
 * Manages the persistence of NotificationTemplate Aggregates
 */
@Injectable()
export class NotificationTemplateRepository
  extends BaseRepository<
    NotificationTemplate,
    NotificationTemplateProps,
    NotificationTemplatePersistenceProps,
    NotificationTemplatePersistenceStrategy
  >
  implements INotificationTemplateRepository
{
  constructor(
    prisma: PrismaService,
    strategy: NotificationTemplatePersistenceStrategy,
    private readonly cache: NotificationTemplateCacheService,
  ) {
    super(prisma, strategy, 'notificationTemplateEntity');
  }

  protected trackState(template: NotificationTemplate): void {
    const persistenceProps = NotificationTemplatePersistenceMapper.toPersistence(template);
    this.snapshots.set(template, persistenceProps);
  }

  /**
   * Load aggregate by event code
   */
  async findByEventCode(eventCode: string): Promise<NotificationTemplate | null> {
    const cached = await this.cache.get(eventCode);
    if (cached) {
      const template = NotificationTemplatePersistenceMapper.toDomain(cached);
      if (template) {
        this.trackState(template);
      }
      return template;
    }

    const raw = await this.prisma.notificationTemplateEntity.findUnique({
      where: { eventCode },
      include: { translations: true },
    });

    if (!raw) {
      return null;
    }

    const template = NotificationTemplatePersistenceMapper.toDomain(raw);
    if (template) {
      this.trackState(template);
    }
    return template;
  }

  /**
   * Load aggregate by ID
   */
  async findById(id: TemplateId): Promise<NotificationTemplate | null> {
    const raw = await this.prisma.notificationTemplateEntity.findUnique({
      where: { id: id.toString() },
      include: { translations: true },
    });

    if (!raw) {
      return null;
    }

    const template = NotificationTemplatePersistenceMapper.toDomain(raw);
    if (template) {
      this.trackState(template);
    }
    return template;
  }

  protected override async getUpdateContext(id: string, tx: any) {
    const translations = await tx.notificationTemplateTranslationEntity.findMany({
      where: { templateId: id },
      select: { id: true },
    });
    return [translations.map((t: any) => t.id)]; // existingTranslationIds
  }

  /**
   * Save aggregate state (Create or Update)
   */
  override async save(template: NotificationTemplate): Promise<void> {
    await super.save(template);
    await this.cache.set(template.eventCode, template.toObject());
  }

  /**
   * Delete template
   */
  async delete(id: TemplateId): Promise<void> {
    const existing = await this.findById(id);
    if (!existing) return;

    await this.prisma.notificationTemplateEntity.delete({
      where: { id: id.toString() },
    });

    await this.cache.invalidate(existing.eventCode);
  }
}

