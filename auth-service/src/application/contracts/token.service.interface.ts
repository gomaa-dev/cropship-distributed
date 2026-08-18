/**
 * Token Service Abstract Class
 * Defines contract for token generation and validation
 * Using abstract class for DI - no @Inject() needed
 */
export abstract class ITokenService {
  abstract generateToken(): string;
  // generateTokenWithExpiry(ttl: number): TokenWithExpiry;  // Future
  // revokeToken(tokenHash: string): Promise<void>;          // Future
}

