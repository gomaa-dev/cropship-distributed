/* eslint-disable sonarjs/no-hardcoded-ip */
import { SecurityAudit } from '../../../domain/models/security-audit.aggregate';
import { IpAddress } from '../../../domain/value-objects/ip-address.vo';
import { Geolocation } from '../../../domain/value-objects/geolocation.vo';

describe('SecurityAudit Aggregate', () => {
  it('should create a new security audit record with expiry', () => {
    const ip = IpAddress.create('192.168.1.1');
    const geo = Geolocation.create('EG', 'Cairo');
    
    const audit = SecurityAudit.create({
      eventType: 'LOGIN_FAILED',
      userId: 'user-123',
      ipAddress: ip,
      userAgent: 'test-agent',
      geolocation: geo,
      ttlDays: 365,
    });

    expect(audit.id).toBeDefined();
    expect(audit.ipAddress.equals(ip)).toBe(true);
    expect(audit.geolocation?.equals(geo)).toBe(true);
    
    // Check expiry is ~1 year in the future
    const expectedExpiry = new Date(audit.timestamp);
    expectedExpiry.setFullYear(expectedExpiry.getFullYear() + 1);
    expect(audit.expiresAt.getFullYear()).toBe(expectedExpiry.getFullYear());
  });
});
