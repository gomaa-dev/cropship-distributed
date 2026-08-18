export class InAppNotificationDto {
  id: string;
  userId: string;
  dispatchId: string;
  eventCode: string;
  category: string;
  title: string;
  body: string;
  actionUrl: string | null;
  isRead: boolean;
  readAt: Date | null;
  createdAt: Date;
  expiresAt: Date;
}
