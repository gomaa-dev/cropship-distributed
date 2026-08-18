import { InAppNotificationDto } from '../../application/dtos/in-app-notification.dto';

export interface InboxQueryOptions {
  limit?: number;
  cursor?: string;
  category?: string;
}

export type CursorPaginatedResult<T> = {
  data: T[];
  nextCursor: string | null;
};

export abstract class IInAppNotificationReadRepository {
  abstract findInbox(
    userId: string,
    options: InboxQueryOptions,
  ): Promise<CursorPaginatedResult<InAppNotificationDto>>;
  abstract countUnread(userId: string): Promise<number>;
  abstract markAsRead(id: string, userId: string): Promise<void>;
  abstract markAllAsRead(userId: string): Promise<number>;
  abstract dismiss(id: string, userId: string): Promise<void>;
  abstract deleteExpired(batchSize: number): Promise<number>;
}
