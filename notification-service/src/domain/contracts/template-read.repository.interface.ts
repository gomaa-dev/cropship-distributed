export interface INotificationTemplateReadRepository {
  findAll(): Promise<any[]>;
  findByEventType(eventType: string): Promise<any | null>;
  findById(id: string): Promise<any | null>;
}
