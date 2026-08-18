import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';

export class PrismaTestClient {
  private static client: PrismaClient | null = null;

  static getClient(databaseUrl?: string): PrismaClient {
    const url = databaseUrl ?? process.env.DATABASE_URL!;
    const pool = new Pool({ connectionString: url });
    const adapter = new PrismaPg(pool);

    if (databaseUrl) {
      // If a URL is provided, always return a new client for that URL
      // This is important for integration tests that might run in parallel with different containers
      return new PrismaClient({
        adapter,
        log: process.env.DEBUG === 'true' ? ['query', 'info', 'warn', 'error'] : ['error'],
      });
    }

    if (!this.client) {
      this.client = new PrismaClient({
        adapter,
        log: process.env.DEBUG === 'true' ? ['query', 'info', 'warn', 'error'] : ['error'],
      });
    }
    return this.client;
  }

  static async cleanup(client: PrismaClient): Promise<void> {
    const tableNames = await client.$queryRaw<
      Array<{ tablename: string }>
    >`SELECT tablename FROM pg_tables WHERE schemaname='public' AND tablename != '_prisma_migrations';`;

    const tables = tableNames.map(({ tablename }) => `"${tablename}"`).join(', ');

    try {
      if (tables.length > 0) {
        await client.$executeRawUnsafe(`TRUNCATE TABLE ${tables} CASCADE;`);
      }
    } catch (error) {
      console.error('Error cleaning up test database:', error);
    }
  }

  static async disconnect(): Promise<void> {
    if (this.client) {
      await this.client.$disconnect();
      this.client = null;
    }
  }
}
