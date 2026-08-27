import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { ITemplateRepository } from '../../domain/contracts/notification-template.repository.interface';
import { INotificationTemplateReadRepository } from '../../domain/contracts/template-read.repository.interface';
import { TEMPLATE_REPO_TOKEN, TEMPLATE_READ_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { NotificationTemplate } from '../../domain/aggregates/notification-template.aggregate';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CreateNotifTemplateUseCase {
  constructor(
    @Inject(TEMPLATE_REPO_TOKEN) private readonly repo: ITemplateRepository,
  ) {}

  async execute(dto: { name: string; eventCode: string; priority: string; channels: string[]; category: string }) {
    const template = NotificationTemplate.create({
      id: uuidv4(),
      name: dto.name,
      eventCode: dto.eventCode,
      priority: dto.priority || 'MEDIUM',
      channels: dto.channels || ['EMAIL'],
      category: dto.category || 'GENERAL',
      isMandatory: false,
      isActive: true,
      translations: [],
    });
    await this.repo.save(template);
    return template;
  }
}

@Injectable()
export class UpdateNotificationTemplateUseCase {
  constructor(
    @Inject(TEMPLATE_REPO_TOKEN) private readonly repo: ITemplateRepository,
  ) {}

  async execute(dto: { id: string; name?: string; channels?: string[] }) {
    const template = await this.repo.findById(dto.id as any);
    if (!template) throw new NotFoundException('Template not found');
    if (dto.name) (template as any).name = dto.name;
    if (dto.channels) template.channels = dto.channels;
    await this.repo.save(template);
    return template;
  }
}

@Injectable()
export class GetNotifTemplateByEventUseCase {
  constructor(
    @Inject(TEMPLATE_READ_REPO_TOKEN) private readonly readRepo: INotificationTemplateReadRepository,
  ) {}

  async execute(eventType: string) {
    return this.readRepo.findByEventType(eventType);
  }
}

@Injectable()
export class ListNotifTemplateUseCase {
  constructor(
    @Inject(TEMPLATE_READ_REPO_TOKEN) private readonly readRepo: INotificationTemplateReadRepository,
  ) {}

  async execute() {
    return this.readRepo.findAll();
  }
}

@Injectable()
export class HydrateTemplateUseCase {
  constructor(
    @Inject(TEMPLATE_READ_REPO_TOKEN) private readonly readRepo: INotificationTemplateReadRepository,
  ) {}

  async execute(dto: { templateId: string; variables: Record<string, string> }) {
    const template = await this.readRepo.findById(dto.templateId);
    if (!template) throw new NotFoundException('Template not found');
    return { ...template, hydratedVariables: dto.variables };
  }
}


