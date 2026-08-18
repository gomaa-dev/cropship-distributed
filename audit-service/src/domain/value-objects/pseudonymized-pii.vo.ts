export class PseudonymizedPii {
  private constructor(
    public readonly encryptedData: string,
    public readonly keyId: string,
    public readonly isErased: boolean = false,
  ) {}

  static create(encryptedData: string, keyId: string): PseudonymizedPii {
    return new PseudonymizedPii(encryptedData, keyId);
  }

  static ERASED(): PseudonymizedPii {
    return new PseudonymizedPii('[ERASED]', 'NONE', true);
  }

  // Note: Actual encryption logic would typically be in a domain service or infra service
  // that uses a KMS. This VO just holds the result.

  equals(other: PseudonymizedPii): boolean {
    return (
      this.encryptedData === other.encryptedData &&
      this.keyId === other.keyId &&
      this.isErased === other.isErased
    );
  }

  toJSON() {
    return {
      encryptedData: this.encryptedData,
      keyId: this.keyId,
      isErased: this.isErased,
    };
  }
}
