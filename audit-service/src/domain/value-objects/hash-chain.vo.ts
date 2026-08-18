import * as crypto from 'crypto';

export class HashChain {
  constructor(
    public readonly previousHash: string,
    public readonly currentHash: string,
  ) {
    this.validate(previousHash, currentHash);
  }

  static initial(): HashChain {
    const genesisHash = '0'.repeat(64);
    return new HashChain(genesisHash, genesisHash);
  }

  static compute(previousHash: string, recordData: string): HashChain {
    const hash = crypto
      .createHash('sha256')
      .update(previousHash + recordData)
      .digest('hex');
    return new HashChain(previousHash, hash);
  }

  private validate(previousHash: string, currentHash: string): void {
    if (!/^[a-f0-9]{64}$/.test(previousHash)) {
      throw new Error('Invalid previous hash format');
    }
    if (!/^[a-f0-9]{64}$/.test(currentHash)) {
      throw new Error('Invalid current hash format');
    }
  }

  equals(other: HashChain): boolean {
    return (
      this.previousHash === other.previousHash && this.currentHash === other.currentHash
    );
  }
}
