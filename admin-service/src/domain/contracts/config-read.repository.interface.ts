export interface ISystemConfigReadRepository {
  findByKey(key: string): Promise<any | null>;
  findAll(): Promise<any[]>;
}

