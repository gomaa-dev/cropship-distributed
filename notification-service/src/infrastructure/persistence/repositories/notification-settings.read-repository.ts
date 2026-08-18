import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { 
  INotificationSettingsReadRepository, 
  NotificationSettingsDto 
} from '../../../domain/contracts/notification-settings.read-repository.interface';
import { NotificationChannel } from '../../../domain/enums/notification-channel.enum';

@Injectable()
export class NotificationSettingsReadRepository implements INotificationSettingsReadRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByUserId(userId: string): Promise<NotificationSettingsDto | null> {
    const raw = await this.prisma.notificationSettingsEntity.findUnique({
      where: { userId },
      include: {
        preferences: true,
      }
    });

    if (!raw) return null;

    return {
      id: raw.id,
      userId: raw.userId,
      preferences: raw.preferences.map(p => ({
        eventCode: p.eventCode,
        channel: p.channel as NotificationChannel,
        enabled: p.enabled,
      })),
      quietHoursEnabled: raw.quietHoursEnabled,
      quietHoursStart: raw.quietHoursStart,
      quietHoursEnd: raw.quietHoursEnd,
      timezone: raw.timezone,
      version: raw.version,
    };
  }

  async isChannelEnabled(
    userId: string,
    eventCode: string,
    channel: NotificationChannel,
  ): Promise<boolean> {
    const preference = await this.prisma.notificationPreference.findFirst({
      where: {
        settings: { userId },
        eventCode,
        channel,
      },
    });

    // Default to true if no preference exists
    return preference ? preference.enabled : true;
  }
}
