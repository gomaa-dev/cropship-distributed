import { Inject, Injectable } from '@nestjs/common';
import { IInAppNotificationReadRepository } from '../../domain/contracts/in-app-notification-read.repository.interface';

@Injectable()
export class MarkAllReadUseCase {
  constructor(
    @Inject(IInAppNotificationReadRepository)
    private readonly readRepo: IInAppNotificationReadRepository,
  ) {}

  async execute(userId: string): Promise<number> {
    return this.readRepo.markAllAsRead(userId);
  }
}

