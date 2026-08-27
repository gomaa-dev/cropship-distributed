export class MockRepository<T extends { id: any }> {
  protected items: Map<string, T> = new Map();

  async save(item: T): Promise<void> {
    this.items.set(item.id.toString(), item);
  }

  async findById(id: any): Promise<T | null> {
    return this.items.get(id.toString()) || null;
  }

  async delete(id: any): Promise<void> {
    this.items.delete(id.toString());
  }

  async findAll(): Promise<T[]> {
    return Array.from(this.items.values());
  }

  async exists(id: any): Promise<boolean> {
    return this.items.has(id.toString());
  }

  // Test helpers
  setupItems(items: T[]): void {
    items.forEach((item) => this.items.set(item.id.toString(), item));
  }

  clear(): void {
    this.items.clear();
  }

  get count(): number {
    return this.items.size;
  }
}
