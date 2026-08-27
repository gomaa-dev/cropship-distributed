import { User } from '../../../modules/user/internal/domain/models/user.aggregate';
import { UserCountry, UserRole } from '../../domain/enums';
import { faker } from '../utils/faker';

export const createTestUser = (
  overrides: Partial<{
    email: string;
    passwordHash: string;
    name: string;
    phoneNumber: string;
    country: UserCountry;
    role: UserRole;
    preferredLanguage: string;
    timezone: string;
  }> = {},
): User => {
  return User.create({
    email: overrides.email ?? faker.internet.email(),
    passwordHash: overrides.passwordHash ?? faker.internet.password(),
    name: overrides.name ?? faker.person.fullName(),
    phoneNumber: overrides.phoneNumber ?? faker.phone.number(),
    country: overrides.country ?? UserCountry.EG,
    role: overrides.role ?? UserRole.CUSTOMER,
    preferredLanguage: overrides.preferredLanguage ?? 'en',
    timezone: overrides.timezone ?? 'UTC',
    occuredAt: new Date(),
  });
};
