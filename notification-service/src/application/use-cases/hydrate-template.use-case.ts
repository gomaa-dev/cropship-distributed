import { Injectable } from '@nestjs/common';
import { INotificationTemplateHydrationService } from '../contracts/template-hydration.service.interface';

export interface HydrateTemplateInput {
  titleTemplate: string;
  bodyTemplate: string;
  context: Record<string, any>;
  actionUrlPattern?: string | null;
}

export interface HydratedTemplate {
  title: string;
  body: string;
  actionUrl?: string | null;
}

@Injectable()
export class HydrateTemplateUseCase {
  constructor(private readonly hydrationService: INotificationTemplateHydrationService) {}

  async execute(input: HydrateTemplateInput): Promise<HydratedTemplate> {
    return await Promise.resolve(this.hydrationService.renderNotification(
      input.titleTemplate,
      input.bodyTemplate,
      input.context,
      input.actionUrlPattern,
    ));
  }
}

