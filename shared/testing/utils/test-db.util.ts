import { PostgreSqlContainer, StartedPostgreSqlContainer } from '@testcontainers/postgresql';
import { execSync } from 'child_process';

export class TestDbUtil {
  private static container: StartedPostgreSqlContainer | null = null;

  static async start(): Promise<string> {
    if (this.container) {
      return this.container.getConnectionUri();
    }

    this.container = await new PostgreSqlContainer('postgres:15-alpine')
      .withDatabase('cropship_test')
      .withUsername('test_user')
      .withPassword('test_pass')
      .start();

    const databaseUrl = this.container.getConnectionUri();
    process.env.DATABASE_URL = databaseUrl;

    return databaseUrl;
  }

  static async stop(): Promise<void> {
    if (this.container) {
      await this.container.stop();
      this.container = null;
    }
  }

  static runMigrations(databaseUrl: string): void {
    try {
      execSync('npx prisma db push --skip-generate', {
        env: {
          ...process.env,
          DATABASE_URL: databaseUrl,
        },
        stdio: 'inherit',
      });
    } catch (error) {
      console.error('Failed to sync Prisma schema:', error);
      throw error;
    }
  }

  static getConnectionString(): string {
    if (!this.container) {
      throw new Error('Test database container not started');
    }
    return this.container.getConnectionUri();
  }
}
