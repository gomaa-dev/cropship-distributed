import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { INotificationReadRepository } from '../../domain/contracts/notification-read.repository.interface';
import { IInAppNotificationRepository } from '../../domain/contracts/in-app-notification.repository.interface';
import { NOTIFICATION_READ_REPO_TOKEN, NOTIFICATION_REPO_TOKEN } from '../../domain/contracts/repository-tokens';

@Injectable()
export class GetInboxUseCase {
  constructor(
    @Inject(NOTIFICATION_READ_REPO_TOKEN)
    private readonly readRepo: INotificationReadRepository,
  ) {}

  async execute(dto: { userId: string; unreadOnly?: boolean; limit?: number; offset?: number }) {
    return this.readRepo.findByUserId(dto.userId, {
      unreadOnly: dto.unreadOnly,
      limit: dto.limit,
      offset: dto.offset,
    });
  }
}

@Injectable()
export class MarkNotificationReadUseCase {
  constructor(
    @Inject(NOTIFICATION_REPO_TOKEN)
    private readonly writeRepo: IInAppNotificationRepository,
  ) {}

  async execute(dto: { id: string }) {
    const notification = await this.writeRepo.findById(dto.id as any);
    if (!notification) throw new NotFoundException('Notification not found');
    notification.markRead();
    await this.writeRepo.save(notification);
  }
}

@Injectable()
export class MarkAllReadUseCase {
  constructor(
    @Inject(NOTIFICATION_REPO_TOKEN)
    private readonly writeRepo: IInAppNotificationRepository,
  ) {}

  async execute(dto: { userId: string }) {
    const unread = await this.writeRepo.findUnreadByUserId(dto.userId);
    for (const notif of unread) {
      notif.markRead();
      await this.writeRepo.save(notif);
    }
  }
}

@Injectable()
export class DismissNotificationUseCase {
  constructor(
    @Inject(NOTIFICATION_REPO_TOKEN)
    private readonly writeRepo: IInAppNotificationRepository,
  ) {}

  async execute(dto: { id: string }) {
    const notification = await this.writeRepo.findById(dto.id as any);
    if (!notification) throw new NotFoundException('Notification not found');
    notification.dismiss();
    await this.writeRepo.save(notification);
  }
}

@Injectable()
export class GetUnreadCountUseCase {
  constructor(
    @Inject(NOTIFICATION_READ_REPO_TOKEN)
    private readonly readRepo: INotificationReadRepository,
  ) {}

  async execute(dto: { userId: string }) {
    return this.readRepo.countUnread(dto.userId);
  }
}

@Injectable()
export class CleanupExpiredUseCase {
  constructor(
    @Inject(NOTIFICATION_REPO_TOKEN)
    private readonly writeRepo: IInAppNotificationRepository,
  ) {}

  async execute() {
    const expired = await this.writeRepo.findExpired();
    for (const notif of expired) {
      await this.writeRepo.delete(notif.id);
    }
  }
}


