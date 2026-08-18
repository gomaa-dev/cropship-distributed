import { UserId } from '@user/domain/value-objects/user-id.vo';

export interface UserProfileInfo {
  userId: string;
  email: string | null;
  phoneNumber: string | null;
  deviceTokens: string[];
  timezone: string;
  preferredLanguage: string;
}

export abstract class IUserProfileResolver {
  abstract resolve(userId: UserId): Promise<UserProfileInfo | null>;
}
