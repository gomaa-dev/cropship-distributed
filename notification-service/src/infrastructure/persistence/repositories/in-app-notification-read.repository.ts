import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import {
  IInAppNotificationReadRepository,
  InboxQueryOptions,
  CursorPaginatedResult,
} from '../../../domain/contracts/in-app-notification-read.repository.interface';
import { InAppNotificationDto } from '../../../application/dtos/in-app-notification.dto';

@Injectable()
export class InAppNotificationReadRepository implements IInAppNotificationReadRepository {
  private readonly logger = new Logger(InAppNotificationReadRepository.name);

  constructor(private readonly prisma: PrismaService) {}

  async findInbox(
    userId: string,
    options: InboxQueryOptions,
  ): Promise<CursorPaginatedResult<InAppNotificationDto>> {
    const { limit = 20, cursor, category } = options;

    const where: any = {
      userId,
      dismissedAt: null,
      expiresAt: { gt: new Date() },
    };

    if (category) {
      where.category = category;
    }

    const take = limit + 1;
    const skip = cursor ? 1 : 0;
    const cursorObj = cursor ? { id: cursor } : undefined;

    const items = await this.prisma.inAppNotificationEntity.findMany({
      where,
      take,
      skip,
      cursor: cursorObj,
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    });

    const hasNextPage = items.length > limit;
    const finalItems = hasNextPage ? items.slice(0, limit) : items;
    const nextCursor = hasNextPage ? finalItems[finalItems.length - 1].id : null;

    return {
      data: finalItems.map((item: any) => ({
        id: item.id,
        userId: item.userId,
        dispatchId: item.dispatchId,
        eventCode: item.eventCode,
        category: item.category,
        title: item.title,
        body: item.body,
        actionUrl: item.actionUrl,
        isRead: item.isRead,
        readAt: item.readAt,
        createdAt: item.createdAt,
        expiresAt: item.expiresAt,
      })),
      nextCursor,
    };
  }

  async countUnread(userId: string): Promise<number> {
    return this.prisma.inAppNotificationEntity.count({
      where: {
        userId,
        isRead: false,
        dismissedAt: null,
        expiresAt: { gt: new Date() },
      },
    });
  }

  async markAsRead(id: string, userId: string): Promise<void> {
    await this.prisma.inAppNotificationEntity.updateMany({
      where: { id, userId },
      data: {
        isRead: true,
        readAt: new Date(),
      },
    });
  }

  async markAllAsRead(userId: string): Promise<number> {
    const result = await this.prisma.inAppNotificationEntity.updateMany({
      where: {
        userId,
        isRead: false,
        dismissedAt: null,
        expiresAt: { gt: new Date() },
      },
      data: {
        isRead: true,
        readAt: new Date(),
      },
    });
    return result.count;
  }

  async dismiss(id: string, userId: string): Promise<void> {
    await this.prisma.inAppNotificationEntity.updateMany({
      where: { id, userId },
      data: {
        dismissedAt: new Date(),
      },
    });
  }

  async deleteExpired(batchSize: number): Promise<number> {
    const result = await this.prisma.inAppNotificationEntity.deleteMany({
      where: {
        expiresAt: { lt: new Date() },
      },
    });
    this.logger.debug({ batchSize }, `Batch size ${batchSize} ignored in simple deleteMany implementation`);
    return result.count;
  }
}



