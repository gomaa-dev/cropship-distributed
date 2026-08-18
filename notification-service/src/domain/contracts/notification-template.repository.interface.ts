import { NotificationTemplate } from '../aggregates/notification-template.aggregate';
import { TemplateId } from '../aggregates/value-objects/template-id.vo';

/**
 * INotificationTemplateRepository (Write Repository)
 * Purpose: Load, modify, and save NotificationTemplate Aggregates
 */
export abstract class INotificationTemplateRepository {
  /**
   * Load template by ID for modification
   */
  abstract findById(id: TemplateId): Promise<NotificationTemplate | null>;

  /**
   * Load template by event code for modification
   */
  abstract findByEventCode(eventCode: string): Promise<NotificationTemplate | null>;

  /**
   * Save aggregate state
   */
  abstract save(template: NotificationTemplate): Promise<void>;

  /**
   * Delete template
   */
  abstract delete(id: TemplateId): Promise<void>;
}

