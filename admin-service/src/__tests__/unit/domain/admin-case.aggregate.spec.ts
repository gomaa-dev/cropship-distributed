import { AdminId } from '@shared/domain/value-object/admin-id.vo';

import {
  CasePriority,
  CaseStatus,
  CaseType,
} from '@modules/admin/domain/enums/case-status.enum';
import { AdminCase } from '@modules/admin/domain/models/admin-case.aggregate';

describe('AdminCase Aggregate', () => {
  const createdBy = AdminId.create();

  it('should create a case in OPEN status', () => {
    const adminCase = AdminCase.create({
      caseNumber: 'CASE-123',
      type: CaseType.CUSTOMER_COMPLAINT,
      priority: CasePriority.NORMAL,
      subjectType: 'customer',
      subjectId: 'cust-456',
      title: 'Missing points',
      description: 'Customer says points not awarded',
      createdById: createdBy,
    });

    expect(adminCase.status).toBe(CaseStatus.OPEN);
    expect(adminCase.statusHistory.length).toBe(1);
    expect(adminCase.statusHistory[0].newStatus).toBe(CaseStatus.OPEN);
  });

  it('should transition to IN_PROGRESS when assigned', () => {
    const adminCase = AdminCase.create({
      caseNumber: 'CASE-123',
      type: CaseType.CUSTOMER_COMPLAINT,
      priority: CasePriority.NORMAL,
      subjectType: 'customer',
      subjectId: 'cust-456',
      title: 'Missing points',
      description: '...',
      createdById: createdBy,
    });
    const assignee = AdminId.create();

    adminCase.assign(assignee, createdBy);

    expect(adminCase.status).toBe(CaseStatus.IN_PROGRESS);
    expect(adminCase.assignedToId!.equals(assignee)).toBe(true);
    expect(adminCase.statusHistory.length).toBe(2);
  });

  it('should prevent invalid transitions', () => {
    const adminCase = AdminCase.create({
      caseNumber: 'CASE-123',
      type: CaseType.CUSTOMER_COMPLAINT,
      priority: CasePriority.NORMAL,
      subjectType: 'customer',
      subjectId: 'cust-456',
      title: 'Missing points',
      description: '...',
      createdById: createdBy,
    });

    // CANNOT go from OPEN to CLOSED directly (must go to RESOLVED or follow workflow)
    // Wait, check my state machine: [CaseStatus.OPEN]: [CaseStatus.IN_PROGRESS, CaseStatus.ESCALATED, CaseStatus.CANCELLED, CaseStatus.RESOLVED]
    // CLOSED is not allowed from OPEN.
    expect(() => adminCase.transitionStatus(CaseStatus.CLOSED, createdBy, 'Done')).toThrow();
  });

  it('should record resolution notes when resolved', () => {
    const adminCase = AdminCase.create({
      caseNumber: 'CASE-123',
      type: CaseType.CUSTOMER_COMPLAINT,
      priority: CasePriority.NORMAL,
      subjectType: 'customer',
      subjectId: 'cust-456',
      title: 'Missing points',
      description: '...',
      createdById: createdBy,
    });

    adminCase.transitionStatus(CaseStatus.RESOLVED, createdBy, 'Points awarded manually');

    expect(adminCase.status).toBe(CaseStatus.RESOLVED);
    expect(adminCase.toObject().resolutionNotes).toBe('Points awarded manually');
    expect(adminCase.toObject().resolvedAt).toBeInstanceOf(Date);
  });
});
