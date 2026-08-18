import { TestDbUtil } from './utils/test-db.util';
import { PrismaTestClient } from './utils/prisma-test-client';

// Increase timeout for Testcontainers
jest.setTimeout(120000);

beforeAll(async () => {
  const dbUrl = await TestDbUtil.start();
  TestDbUtil.runMigrations(dbUrl);
  // Ensure the client uses the correct URL
  PrismaTestClient.getClient(dbUrl);
});

afterAll(async () => {
  await PrismaTestClient.disconnect();
  await TestDbUtil.stop();
});

beforeEach(async () => {
  const dbUrl = TestDbUtil.getConnectionString();
  const prisma = PrismaTestClient.getClient(dbUrl);
  await prisma.$executeRawUnsafe('BEGIN');
});

afterEach(async () => {
  const dbUrl = TestDbUtil.getConnectionString();
  const prisma = PrismaTestClient.getClient(dbUrl);
  await prisma.$executeRawUnsafe('ROLLBACK');
});
