import { Injectable } from '@nestjs/common';
import { FindAllTemplatesOptions, FindAllTemplatesResult, INotificationNotificationTemplateReadRepository } from '../../domain/contracts/notification-template.read.repository.interface';

@Injectable()
export class ListNotificationTemplatesUseCase {
  constructor(private readonly templateReadRepo: INotificationNotificationTemplateReadRepository) {}

  async execute(options?: FindAllTemplatesOptions): Promise<FindAllTemplatesResult> {
    return this.templateReadRepo.findAll(options);
  }
}


