import { Inject, Injectable } from '@nestjs/common';
import {
  IInAppNotificationReadRepository,
  InboxQueryOptions,
  CursorPaginatedResult,
} from '../../domain/contracts/in-app-notification-read.repository.interface';
import { InAppNotificationDto } from '@shared/dtos/notification/in-app-notification.dto';

@Injectable()
export class GetInboxUseCase {
  constructor(
    @Inject(IInAppNotificationReadRepository)
    private readonly readRepo: IInAppNotificationReadRepository,
  ) {}

  async execute(
    userId: string,
    options: InboxQueryOptions,
  ): Promise<CursorPaginatedResult<InAppNotificationDto>> {
    return this.readRepo.findInbox(userId, options);
  }
}

