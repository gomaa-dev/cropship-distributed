import { NotificationTemplateProps } from '../aggregates/notification-template.aggregate';

export interface NotificationTemplateListItemDto {
  id: string;
  name: string;
  eventCode: string;
  isActive: boolean;
  isMandatory: boolean;
  priority: string;
  createdAt: Date;
  channels?: string[] | null;
  body?: string;
}


export interface FindAllTemplatesOptions {
  isActive?: boolean;
  channels?: string[];
  skip?: number;
  take?: number;
}

export interface FindAllTemplatesResult {
  templates: NotificationTemplateListItemDto[];
  total: number;
}

export abstract class INotificationNotificationTemplateReadRepository {
  abstract findById(id: string): Promise<NotificationTemplateProps | null>;
  abstract findByEventCode(eventCode: string): Promise<NotificationTemplateProps | null>;
  abstract findAll(options?: FindAllTemplatesOptions): Promise<FindAllTemplatesResult>;
  abstract existsByEventCode(eventCode: string): Promise<boolean>;
}


