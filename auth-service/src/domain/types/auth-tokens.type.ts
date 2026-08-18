import { CustomerType, SupplierType, UserRole } from '@shared/domain/enums';

export type AuthUser = {
  id: string;
  email: string | null;
  phoneNumber: string | null;
  name: string;
  role: UserRole;
  preferredLanguage: string;
  hasCompletedOnboarding: boolean;
  phoneVerified: boolean;
  customerId?: string;
  supplierId?: string;
  type?: CustomerType | SupplierType;
};

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

export type AuthResponse = AuthTokens & {
  user: AuthUser;
  isNewUser?: boolean;
  wasAutoLinked?: boolean;
};
