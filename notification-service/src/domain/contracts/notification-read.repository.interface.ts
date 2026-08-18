export interface InboxFilters {
  unreadOnly?: boolean;
  limit?: number;
  offset?: number;
}

export interface INotificationReadRepository {
  findByUserId(userId: string, filters?: InboxFilters): Promise<any[]>;
  countUnread(userId: string): Promise<number>;
}
