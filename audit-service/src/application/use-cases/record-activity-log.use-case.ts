import { Injectable, Inject } from '@nestjs/common';
import { IActivityLogRepository } from '../../domain/contracts/activity-log.repository.interface';
import { ActivityLog } from '../../domain/aggregates/activity-log.aggregate';

@Injectable()
export class RecordActivityLogUseCase {
  constructor(
    @Inject('IActivityLogRepository') private readonly repository: IActivityLogRepository
  ) {}

  async execute(data: any): Promise<void> {
    const log = new ActivityLog(
      data.id, data.userId, data.action, data.resource, data.resourceId, data.status, data.details, data.occurredAt
    );
    await this.repository.save(log);
  }
}
