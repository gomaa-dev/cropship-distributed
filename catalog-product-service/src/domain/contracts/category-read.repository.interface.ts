export interface ICategoryReadRepository {
  findById(id: string): Promise<any | null>;
  findAll(): Promise<any[]>;
}
