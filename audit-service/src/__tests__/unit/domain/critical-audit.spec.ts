import { CriticalAudit } from '../../../domain/models/critical-audit.aggregate';

describe('CriticalAudit Domain', () => {
  it('should create a new critical audit record with hash chain', () => {
    const previousHash = '0'.repeat(64);
    const audit = CriticalAudit.create({
      eventType: 'USER_DELETED',
      entityType: 'USER',
      entityId: 'user-123',
      performedBy: 'admin-456',
      reason: 'Violated terms',
      previousHash,
    });

    expect(audit.id).toBeDefined();
    expect(audit.hashChain.previousHash).toBe(previousHash);
    expect(audit.hashChain.currentHash).toHaveLength(64);
    expect(audit.timestamp).toBeDefined();
  });

  it('should be immutable', () => {
    const audit = CriticalAudit.create({
      eventType: 'USER_DELETED',
      entityType: 'USER',
      entityId: 'user-123',
      previousHash: '0'.repeat(64),
    });

    expect(() => {
      (audit as any).entityId = 'new-id';
    }).toThrow();
  });
});
