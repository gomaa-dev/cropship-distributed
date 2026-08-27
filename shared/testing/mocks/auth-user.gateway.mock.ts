import { UserRole } from '@shared/domain/enums';

import { IAuthUserGateway } from '@modules/auth/internal/application/contracts/auth-user.gateway.interface';
import { CreateUserDto, UserIdentityDto } from '@modules/user/shared/api/user-api.interface';

interface MockUserEntry {
  identity: UserIdentityDto;
  phoneNumber?: string;
}

export class MockAuthUserGateway implements IAuthUserGateway {
  private users: Map<string, MockUserEntry> = new Map();

  createUser = jest
    .fn()
    .mockImplementation(async (data: CreateUserDto): Promise<UserIdentityDto> => {
      const identity: UserIdentityDto = {
        id: Math.random().toString(36).substring(7),
        email: data.email ?? null,
        name: data.name || null,
        passwordHash: data.passwordHash || 'hashed-password',
        role: data.role || UserRole.CUSTOMER,
        phoneNumber: data.phoneNumber ?? null,
        isActive: true,
        emailVerified: false,
        phoneVerified: false,
        preferredLanguage: 'en',
        hasCompletedOnboarding: false,
        createdAt: new Date(),
        deletedAt: null,
      };

      this.users.set(identity.id, {
        identity,
        phoneNumber: data.phoneNumber,
      });

      return identity;
    });

  findByEmail = jest
    .fn()
    .mockImplementation(async (email: string): Promise<UserIdentityDto | null> => {
      const entry = Array.from(this.users.values()).find((u) => u.identity.email === email);
      return entry ? entry.identity : null;
    });

  findById = jest
    .fn()
    .mockImplementation(async (userId: any): Promise<UserIdentityDto | null> => {
      const entry = this.users.get(userId.toString());
      return entry ? entry.identity : null;
    });

  findByPhoneNumber = jest
    .fn()
    .mockImplementation(async (phoneNumber: string): Promise<UserIdentityDto | null> => {
      const entry = Array.from(this.users.values()).find((u) => u.identity.phoneNumber === phoneNumber);
      return entry ? entry.identity : null;
    });

  findUserRoleById = jest
    .fn()
    .mockImplementation(async (userId: any): Promise<UserRole | null> => {
      const entry = this.users.get(userId.toString());
      return entry ? entry.identity.role : null;
    });

  updatePhoneNumber = jest
    .fn()
    .mockImplementation(async (userId: any, phoneNumber: string): Promise<void> => {
      const entry = this.users.get(userId.toString());
      if (entry) {
        entry.phoneNumber = phoneNumber;
        entry.identity.phoneNumber = phoneNumber;
        entry.identity.phoneVerified = false;
      }
    });

  markEmailAsVerified = jest.fn().mockImplementation(async (userId: any): Promise<void> => {
    const entry = this.users.get(userId.toString());
    if (entry) {
      entry.identity.emailVerified = true;
    }
  });

  markPhoneAsVerified = jest.fn().mockImplementation(async (userId: any): Promise<void> => {
    const entry = this.users.get(userId.toString());
    if (entry) {
      entry.identity.phoneVerified = true;
    }
  });

  updatePassword = jest
    .fn()
    .mockImplementation(async (userId: string, passwordHash: string): Promise<void> => {
      const entry = this.users.get(userId);
      if (entry) {
        entry.identity.passwordHash = passwordHash;
      }
    });

  // Test helpers
  setupUser(user: UserIdentityDto & { phoneNumber?: string }): void {
    const { phoneNumber, ...identity } = user;
    const resolvedIdentity: UserIdentityDto = {
      ...identity,
      phoneNumber: phoneNumber || user.phoneNumber || null,
    };
    this.users.set(resolvedIdentity.id, {
      identity: resolvedIdentity,
      phoneNumber: phoneNumber || user.phoneNumber || undefined,
    });
  }

  clear(): void {
    this.users.clear();
  }
}
