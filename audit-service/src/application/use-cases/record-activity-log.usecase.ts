import { Injectable, Logger } from '@nestjs/common';
import { IActivityLogRepository } from '../../domain/contracts/activity-log.repository.interface';
import { ActivityLog } from '../../domain/aggregates/activity-log.aggregate';
import { RecordActivityLogCommand } from '../commands/record-activity-log.command';

@Injectable()
export class RecordActivityLogUseCase {
  private readonly logger = new Logger(RecordActivityLogUseCase.name);

  constructor(private readonly repository: IActivityLogRepository) {}

  async execute(command: RecordActivityLogCommand): Promise<void> {
    this.logger.debug({ action: command.action }, `Recording activity log: ${command.action}`);

    const log = ActivityLog.create(command);

    await this.repository.save(log);
  }
}

