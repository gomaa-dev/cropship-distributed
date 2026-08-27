import { PrismaTestClient } from '@shared/testing/utils/prisma-test-client';
import { TokenRepository } from '../../../infra/repos/token.repository';
import { AuthEventPublisher } from '../../../infra/events/auth-event-publisher';
import { createTestToken } from '@shared/testing/factories/token.factory';
import { TokenPersistenceStrategy } from '../../../infra/mappers/token-persistence.strategy';
import { TokenType } from '@shared/domain/enums';
import { faker } from '@shared/testing/utils/faker';
import { UserId } from '@shared/domain/value-object/user-id.vo';

describe('TokenRepository (Integration)', () => {
  let repository: TokenRepository;
  let prisma: any;
  let mockEventPublisher: jest.Mocked<AuthEventPublisher>;
  let testUser: any;

  beforeAll(async () => {
    prisma = PrismaTestClient.getClient();
    mockEventPublisher = {
      publishAll: jest.fn().mockResolvedValue(undefined),
    } as any;
    const strategy = new TokenPersistenceStrategy();
    repository = new TokenRepository(prisma, strategy, mockEventPublisher);

    // Create a user for foreign key constraints
    testUser = await prisma.userEntity.create({
      data: {
        id: faker.string.uuid(),
        email: faker.internet.email(),
        password: 'hashed-password',
        name: 'Test User',
        role: 'CUSTOMER',
      },
    });
  });

  beforeEach(async () => {
    jest.clearAllMocks();
    await PrismaTestClient.cleanup(prisma);
    
    // Re-create test user after cleanup
    testUser = await prisma.userEntity.create({
      data: {
        id: faker.string.uuid(),
        email: faker.internet.email(),
        password: 'hashed-password',
        name: 'Test User',
        role: 'CUSTOMER',
      },
    });
  });

  describe('save', () => {
    it('should create a new Token', async () => {
      const token = createTestToken({
        userId: UserId.fromString(testUser.id),
        token: 'test-token-123',
        type: TokenType.PASSWORD_RESET,
      });

      await repository.save(token);

      const found = await repository.findByToken('test-token-123');
      expect(found).not.toBeNull();
      expect(found!.token).toBe('test-token-123');
      expect(found!.id.toNumber()).toBeGreaterThan(0);
    });
  });

  describe('findById', () => {
    it('should find token by id', async () => {
      const tokenStr = 'find-me-' + Date.now();
      const token = createTestToken({ userId: UserId.fromString(testUser.id), token: tokenStr });
      await repository.save(token);

      const saved = await repository.findByToken(tokenStr);
      const found = await repository.findById(saved!.id);

      expect(found).not.toBeNull();
      expect(found!.token).toBe(tokenStr);
    });
  });

  describe('findByToken', () => {
    it('should find token with user details', async () => {
      const tokenStr = 'token-with-user-' + Date.now();
      const token = createTestToken({ userId: UserId.fromString(testUser.id), token: tokenStr });
      await repository.save(token);

      const found = await repository.findByToken(tokenStr);

      expect(found).not.toBeNull();
      expect(found!.token).toBe(tokenStr);
    });
  });

  describe('findAllActiveByUser', () => {
    it('should find all active tokens for user', async () => {
      await repository.save(createTestToken({ userId: UserId.fromString(testUser.id), type: TokenType.EMAIL_VERIFICATION }));
      await repository.save(createTestToken({ userId: UserId.fromString(testUser.id), type: TokenType.EMAIL_VERIFICATION }));
      
      const expiredToken = createTestToken({ 
        userId: UserId.fromString(testUser.id), 
        type: TokenType.EMAIL_VERIFICATION,
        expiresAt: new Date(Date.now() - 1000) 
      });
      await repository.save(expiredToken);

      const actives = await repository.findAllActiveByUser(testUser.id, TokenType.EMAIL_VERIFICATION);

      expect(actives.length).toBe(2);
    });
  });
});
