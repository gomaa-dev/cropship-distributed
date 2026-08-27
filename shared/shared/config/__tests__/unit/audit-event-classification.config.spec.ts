import { toAuditEventType } from '../../audit-event-classification.config';

describe('Audit Event Classification Config', () => {
  describe('toAuditEventType', () => {
    it('should convert standard event name to screaming snake case', () => {
      expect(toAuditEventType('RefundCompleted')).toBe('REFUND_COMPLETED');
    });

    it('should strip Event suffix', () => {
      expect(toAuditEventType('UserDeletedEvent')).toBe('USER_DELETED');
      expect(toAuditEventType('LoginFailedEvent')).toBe('LOGIN_FAILED');
    });

    it('should preserve ByAdmin suffix', () => {
      expect(toAuditEventType('UserForceLoggedOutByAdmin')).toBe('USER_FORCE_LOGGED_OUT_BY_ADMIN');
      expect(toAuditEventType('UserUnlockedByAdmin')).toBe('USER_UNLOCKED_BY_ADMIN');
    });

    it('should return already screaming snake case as-is', () => {
      expect(toAuditEventType('USER_FORCE_LOGGED_OUT_BY_ADMIN')).toBe('USER_FORCE_LOGGED_OUT_BY_ADMIN');
    });

    it('should handle complex PascalCase correctly', () => {
      expect(toAuditEventType('PaymentAuthorized')).toBe('PAYMENT_AUTHORIZED');
      expect(toAuditEventType('AccountLocked')).toBe('ACCOUNT_LOCKED');
    });
  });
});
