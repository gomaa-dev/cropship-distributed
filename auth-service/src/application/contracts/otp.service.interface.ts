/**
 * Verification Code Service Abstract Class
 * Defines contract for verification code operations
 * Using abstract class for DI - no @Inject() needed
 */
export abstract class IOTPService {
  abstract generateOTP(): string;

  //   generateCodeWithExpiry(ttl: number): { code: string; expiresAt: Date };
  //   isCodeExpired(createdAt: Date, ttl: number): boolean;
  //   limitAttempts(identifier: string): Promise<boolean>;  // Rate limiting
}

