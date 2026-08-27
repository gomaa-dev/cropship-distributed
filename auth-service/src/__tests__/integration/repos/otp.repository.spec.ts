import { UserId } from '@shared/domain/value-object/user-id.vo';
import { OTPType } from '@shared/domain/enums';
import { createTestOTP } from '@shared/testing/factories/otp.factory';
import { PrismaTestClient } from '@shared/testing/utils/prisma-test-client';
import { OTPId } from '../../../domain/value-objects/otp-id.vo';
import { AuthEventPublisher } from '../../../infra/events/auth-event-publisher';
import { OTPRepository } from '../../../infra/repos/otp.repository';
import { OTPPersistenceStrategy } from '../../../infra/mappers/otp-persistence.strategy';

describe('OTPRepository (Integration)', () => {
  let repository: OTPRepository;
  let prisma: any;
  let mockEventPublisher: jest.Mocked<AuthEventPublisher>;
  let testUser: any;

  beforeAll(async () => {
    prisma = PrismaTestClient.getClient();
    mockEventPublisher = {
      publishAll: jest.fn().mockResolvedValue(undefined),
    } as any;
    const strategy = new OTPPersistenceStrategy();
    repository = new OTPRepository(prisma, strategy, mockEventPublisher);
  });

  beforeEach(async () => {
    jest.clearAllMocks();
    await PrismaTestClient.cleanup(prisma);
    
    // Create a user for foreign key constraints
    testUser = await prisma.userEntity.create({
      data: {
        id: 'user-123',
        email: 'otp-test@example.com',
        password: 'hashed-password',
        name: 'OTP User',
        role: 'CUSTOMER',
      },
    });
  });

  describe('save', () => {
    it('should create a new OTP', async () => {
      const otp = createTestOTP({
        userId: UserId.fromString(testUser.id),
        code: '111222',
        identifier: '+1234567890',
        type: OTPType.PHONE_VERIFICATION,
      });

      await repository.save(otp);

      // Since BaseRepository doesn't update the ID in the domain object,
      // we find it by code to verify it exists and get its real ID
      const found = await repository.findByCode('+1234567890', '111222');
      expect(found).not.toBeNull();
      expect(found!.id.toNumber()).toBeGreaterThan(0);
      expect(found!.code).toBe('111222');
    });

    it('should update an existing OTP', async () => {
      const otp = createTestOTP({ 
        userId: UserId.fromString(testUser.id),
        code: '111111',
        identifier: 'update-me@example.com'
      });
      await repository.save(otp);

      const saved = await repository.findByCode('update-me@example.com', '111111');
      saved!.markUsed();
      await repository.save(saved!);

      const dbOtp = await prisma.oTPEntity.findUnique({
        where: { id: saved!.id.toNumber() },
      });
      expect(dbOtp.isValid).toBe(false);
      expect(dbOtp.usedAt).not.toBeNull();
    });
  });

  describe('findById', () => {
    it('should find OTP by id', async () => {
      const otp = createTestOTP({ 
        userId: UserId.fromString(testUser.id),
        code: '222333',
        identifier: 'find-by-id@example.com'
      });
      await repository.save(otp);

      const saved = await repository.findByCode('find-by-id@example.com', '222333');
      const found = await repository.findById(saved!.id);

      expect(found).not.toBeNull();
      expect(found?.code).toBe('222333');
    });

    it('should return null if not found', async () => {
      const found = await repository.findById(OTPId.fromNumber(999999));
      expect(found).toBeNull();
    });
  });

  describe('findByCode', () => {
    it('should find OTP by identifier and code', async () => {
      const identifier = '+19998887777';
      const code = '654321';
      await repository.save(createTestOTP({ 
        userId: UserId.fromString(testUser.id),
        identifier, 
        code 
      }));

      const found = await repository.findByCode(identifier, code);

      expect(found).not.toBeNull();
      expect(found!.code).toBe(code);
      expect(found!.identifier).toBe(identifier);
    });
  });

  describe('findActiveByIdentifier', () => {
    it('should find active OTPs for identifier', async () => {
      const identifier = 'active@example.com';
      const uid = UserId.fromString(testUser.id);
      await repository.save(createTestOTP({ userId: uid, identifier, type: OTPType.EMAIL_VERIFICATION }));
      await repository.save(createTestOTP({ userId: uid, identifier, type: OTPType.EMAIL_VERIFICATION }));

      const otp3 = createTestOTP({ userId: uid, identifier, type: OTPType.EMAIL_VERIFICATION });
      otp3.invalidate();
      await repository.save(otp3);

      const actives = await repository.findActiveByIdentifier(
        identifier,
        OTPType.EMAIL_VERIFICATION,
      );

      expect(actives.length).toBe(2);
    });
  });

  describe('deleteExpired', () => {
    it('should delete expired OTPs', async () => {
      const past = new Date(Date.now() - 10000);
      const uid = UserId.fromString(testUser.id);
      await repository.save(createTestOTP({ userId: uid, expiresAt: past }));
      await repository.save(createTestOTP({ userId: uid, expiresAt: past }));
      await repository.save(createTestOTP({ userId: uid, expiresAt: new Date(Date.now() + 10000) }));

      const deleted = await repository.deleteExpired();

      expect(deleted).toBe(2);
    });
  });
});
