import { Inject, Injectable, Logger } from '@nestjs/common';
import { IInAppNotificationReadRepository } from '../../domain/contracts/in-app-notification-read.repository.interface';

@Injectable()
export class CleanupExpiredUseCase {
  private readonly logger = new Logger(CleanupExpiredUseCase.name);

  constructor(
    @Inject(IInAppNotificationReadRepository)
    private readonly readRepo: IInAppNotificationReadRepository,
  ) {}

  async execute(batchSize = 1000): Promise<number> {
    const count = await this.readRepo.deleteExpired(batchSize);
    if (count > 0) {
      this.logger.log({ count }, `Cleaned up ${count} expired in-app notifications`);
    }
    return count;
  }
}

