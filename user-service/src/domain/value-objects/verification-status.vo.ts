/**
 * VerificationStatus Value Object
 * Encapsulates email and phone verification state
 * ≤4 properties: uses _propertyName pattern
 */
export class VerificationStatus {
  private constructor(
    private readonly _emailVerified: boolean,
    private readonly _phoneVerified: boolean,
  ) {}

  // ==================== GETTERS ====================
  get emailVerified(): boolean {
    return this._emailVerified;
  }

  get phoneVerified(): boolean {
    return this._phoneVerified;
  }

  // ==================== DOMAIN LOGIC ====================
  isFullyVerified(): boolean {
    return this._emailVerified && this._phoneVerified;
  }

  // ==================== IMMUTABLE TRANSFORMATIONS ====================
  markEmailAsVerified(): VerificationStatus {
    return new VerificationStatus(true, this._phoneVerified);
  }

  resetEmailVerification(): VerificationStatus {
    return new VerificationStatus(false, this._phoneVerified);
  }

  markPhoneAsVerified(): VerificationStatus {
    return new VerificationStatus(this._emailVerified, true);
  }

  resetPhoneVerification(): VerificationStatus {
    return new VerificationStatus(this._emailVerified, false);
  }

  // ==================== FACTORY METHODS ====================
  static createUnverified(): VerificationStatus {
    return new VerificationStatus(false, false);
  }

  static fromData(data: { emailVerified: boolean; phoneVerified: boolean }): VerificationStatus {
    return new VerificationStatus(data.emailVerified, data.phoneVerified);
  }

  static rehydrate(data: { emailVerified: boolean; phoneVerified: boolean }): VerificationStatus {
    return new VerificationStatus(data.emailVerified, data.phoneVerified);
  }
}
