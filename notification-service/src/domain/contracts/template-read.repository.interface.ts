export interface ITemplateReadRepository {
  findAll(): Promise<any[]>;
  findByEventType(eventType: string): Promise<any | null>;
  findById(id: string): Promise<any | null>;
}
