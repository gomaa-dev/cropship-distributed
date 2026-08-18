import { NotificationPriority } from '@shared/domain/enums';

export interface UpdateNotificationTemplateCommand {
  readonly name?: string;
  readonly translations?: { locale: string; title: string; body: string }[];
  readonly priority?: NotificationPriority;
  readonly channels?: readonly string[];
  readonly isMandatory?: boolean;
}
