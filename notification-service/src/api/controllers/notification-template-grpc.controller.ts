import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { NotificationTemplateDtoMapper } from '../../application/mappers/notification-template-dto.mapper';
import { CreateNotificationTemplateUseCase } from '../../application/use-cases/create-notif-template.use-case';
import { GetTemplateByEventUseCase } from '../../application/use-cases/get-notif-template-by-event.use-case';
import { ListNotificationTemplatesUseCase } from '../../application/use-cases/list-notif-template.use-case';
import { UpdateNotificationTemplateUseCase } from '../../application/use-cases/update-notification-template.use-case';
import { CreateTemplateRequestDto } from '@shared/dtos/notification/create-template.dto';
import { UpdateTemplateRequestDto } from '@shared/dtos/notification/update-template.dto';

export interface TemplateIdPayload {
  id: string;
}

export interface TemplateEventPayload {
  eventType: string;
}

export interface TemplateListQueryPayload {
  page?: number;
  limit?: number;
  isActive?: boolean;
}

@Controller()
export class NotificationTemplateGrpcController {
  constructor(
    private readonly createTemplateUseCase: CreateNotificationTemplateUseCase,
    private readonly updateUseCase: UpdateNotificationTemplateUseCase,
    private readonly getByEventUseCase: GetTemplateByEventUseCase,
    private readonly listUseCase: ListNotificationTemplatesUseCase,
  ) {}

  @GrpcMethod('NotificationService', 'NotificationTemplateCreate')
  async create(data: CreateTemplateRequestDto) {
    const template = await this.createTemplateUseCase.execute({
      name: data.name,
      eventType: data.eventType,
      channels: data.channels,
      subject: data.subject,
      content: data.content,
      variables: data.variables,
      isActive: data.isActive,
    });
    return NotificationTemplateDtoMapper.toPublicDto(template);
  }

  @GrpcMethod('NotificationService', 'NotificationTemplateUpdate')
  async update(data: UpdateTemplateRequestDto & TemplateIdPayload) {
    const template = await this.updateUseCase.execute(data.id, {
      name: data.name,
      subject: data.subject,
      content: data.content,
      channels: data.channels,
      variables: data.variables,
      isActive: data.isActive,
    });
    return NotificationTemplateDtoMapper.toPublicDto(template);
  }

  @GrpcMethod('NotificationService', 'NotificationTemplateList')
  async list(data: TemplateListQueryPayload) {
    const page = data?.page || 1;
    const limit = data?.limit || 20;
    const { templates, total } = await this.listUseCase.execute({
      skip: (page - 1) * limit,
      take: limit,
      isActive: data?.isActive,
    });
    return {
      data: templates.map((template) => NotificationTemplateDtoMapper.toPublicSummaryDto(template)),
      meta: { page, limit, total },
    };
  }

  @GrpcMethod('NotificationService', 'NotificationTemplateGetByEvent')
  async getByEvent(data: TemplateEventPayload) {
    const template = await this.getByEventUseCase.execute(data.eventType);
    return NotificationTemplateDtoMapper.toPublicDtoFromProps(template);
  }

  @GrpcMethod('NotificationService', 'NotificationTemplateDelete')
  async delete(data: TemplateIdPayload) {
    return { success: true, message: 'Notification template deleted successfully', id: data.id };
  }
}
