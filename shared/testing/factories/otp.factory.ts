import { CreateOTPCommand, OTP } from '../../../modules/auth/internal/domain/models/otp.aggregate';
import { OTPType } from '../../domain/enums';
import { faker } from '../utils/faker';

export const createTestOTPCommand = (
  overrides: Partial<CreateOTPCommand> = {},
): CreateOTPCommand => ({
  userId: null,
  code: faker.string.numeric(6),
  identifier: faker.phone.number(),
  type: OTPType.PHONE_VERIFICATION,
  channel: null,
  expiresAt: new Date(Date.now() + 300000), // 5 minutes from now
  ipAddress: faker.internet.ip(),
  ...overrides,
});

export const createTestOTP = (overrides: Partial<CreateOTPCommand> = {}): OTP => {
  return OTP.create(createTestOTPCommand(overrides));
};
