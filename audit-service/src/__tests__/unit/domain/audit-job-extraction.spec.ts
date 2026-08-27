import { extractSecurityActor, AuditJobData } from '../../../domain/types/audit-job.types';

describe('Audit Job Extraction', () => {
  describe('extractSecurityActor', () => {
    it('should extract actor from envelope userId', () => {
      const jobData = {
        userId: 'actor-123',
        payload: {
          userId: 'target-456',
        },
        eventName: 'TestEvent',
      } as AuditJobData;

      const actor = extractSecurityActor(jobData);
      expect(actor).toEqual({ type: 'userId', value: 'actor-123' });
    });

    it('should extract actor from payload userId if envelope is missing', () => {
      const jobData = {
        userId: null,
        payload: {
          userId: 'target-456',
        },
        eventName: 'TestEvent',
      } as AuditJobData;

      const actor = extractSecurityActor(jobData);
      expect(actor).toEqual({ type: 'userId', value: 'target-456' });
    });

    it('should extract actor from payload adminId as fallback', () => {
      const jobData = {
        userId: null,
        payload: {
          adminId: 'admin-789',
          targetUserId: 'user-123',
        },
        eventName: 'UserForceLoggedOutByAdmin',
      } as AuditJobData;

      const actor = extractSecurityActor(jobData);
      expect(actor).toEqual({ type: 'userId', value: 'admin-789' });
    });

    it('should extract actor from payload actorId as fallback', () => {
      const jobData = {
        userId: null,
        payload: {
          actorId: 'actor-999',
        },
        eventName: 'SomeSecurityEvent',
      } as AuditJobData;

      const actor = extractSecurityActor(jobData);
      expect(actor).toEqual({ type: 'userId', value: 'actor-999' });
    });

    it('should extract actor from payload email as last resort', () => {
      const jobData = {
        userId: null,
        payload: {
          email: 'test@example.com',
        },
        eventName: 'TestEvent',
      } as AuditJobData;

      const actor = extractSecurityActor(jobData);
      expect(actor).toEqual({ type: 'email', value: 'test@example.com' });
    });

    it('should throw if no actor can be attributed', () => {
      const jobData = {
        userId: null,
        payload: {},
        eventName: 'TestEvent',
      } as AuditJobData;

      expect(() => extractSecurityActor(jobData)).toThrow(
        '[SecurityAuditProcessor] Cannot record security event "TestEvent" without an attributable userId or email.',
      );
    });
  });
});
