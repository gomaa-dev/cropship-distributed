import { HashChain } from '../../../domain/value-objects/hash-chain.vo';

describe('HashChain Value Object', () => {
  it('should compute a valid SHA-256 hash', () => {
    const previousHash = '0'.repeat(64);
    const data = 'some-record-data';
    const chain = HashChain.compute(previousHash, data);

    expect(chain.previousHash).toBe(previousHash);
    expect(chain.currentHash).toMatch(/^[a-f0-9]{64}$/);
    
    // Verify deterministic hash
    const chain2 = HashChain.compute(previousHash, data);
    expect(chain.currentHash).toBe(chain2.currentHash);
  });

  it('should throw error for invalid hash format', () => {
    expect(() => new HashChain('invalid', 'also-invalid')).toThrow('Invalid previous hash format');
  });

  it('should create initial genesis hash chain', () => {
    const chain = HashChain.initial();
    expect(chain.previousHash).toBe('0'.repeat(64));
    expect(chain.currentHash).toBe('0'.repeat(64));
  });
});
