export interface ICarouselReadRepository {
  findActive(): Promise<any[]>;
  findById(id: string): Promise<any | null>;
}
