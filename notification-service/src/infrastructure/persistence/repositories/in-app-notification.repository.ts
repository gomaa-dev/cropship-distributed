import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { IInAppNotificationRepository } from '../../../domain/contracts/in-app-notification.repository.interface';
import { InAppNotification } from '../../../domain/aggregates/in-app-notification.entity';
import { InAppNotificationId } from '../../../domain/aggregates/value-objects/in-app-notification-id.vo';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { DispatchId } from '../../../domain/aggregates/value-objects/dispatch-id.vo';
import { InAppNotificationMapper } from '../mappers/in-app-notification.mapper';

@Injectable()
export class InAppNotificationRepository implements IInAppNotificationRepository {
  constructor(private readonly prisma: PrismaService) {}

  async save(notification: InAppNotification): Promise<void> {
    const data = InAppNotificationMapper.toPersistence(notification);

    await this.prisma.inAppNotificationEntity.upsert({
      where: {
        dispatchId_userId: {
          dispatchId: data.dispatchId,
          userId: data.userId,
        },
      },
      create: data,
      update: data,
    });
  }

  async findById(id: InAppNotificationId): Promise<InAppNotification | null> {
    const record = await this.prisma.inAppNotificationEntity.findUnique({
      where: { id: id.toString() },
    });

    if (!record) return null;

    return InAppNotificationMapper.toDomain(record);
  }

  async findByDispatchAndUser(
    dispatchId: DispatchId,
    userId: UserId,
  ): Promise<InAppNotification | null> {
    const record = await this.prisma.inAppNotificationEntity.findUnique({
      where: {
        dispatchId_userId: {
          dispatchId: dispatchId.toString(),
          userId: userId.value,
        },
      },
    });

    if (!record) return null;

    return InAppNotificationMapper.toDomain(record);
  }
}



