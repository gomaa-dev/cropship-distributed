import {
  CasePriority,
  CaseType,
} from '../../../modules/admin/internal/domain/enums/case-status.enum';
import { AdminCase } from '../../../modules/admin/internal/domain/models/admin-case.aggregate';
import { AdminId } from '../../domain/value-object/admin-id.vo';
import { faker } from '../utils/faker';

export const createTestAdminCase = (
  overrides: Partial<{
    caseNumber: string;
    type: CaseType;
    priority: CasePriority;
    title: string;
    description: string;
    createdById: string;
  }> = {},
): AdminCase => {
  const createdById = overrides.createdById
    ? AdminId.fromString(overrides.createdById)
    : AdminId.create();

  return AdminCase.create({
    caseNumber: overrides.caseNumber ?? `CASE-${faker.string.numeric(6)}`,
    type: overrides.type ?? CaseType.GENERAL_INQUIRY,
    priority: overrides.priority ?? CasePriority.NORMAL,
    subjectType: 'CUSTOMER',
    subjectId: faker.string.uuid(),
    title: overrides.title ?? faker.lorem.sentence(),
    description: overrides.description ?? faker.lorem.paragraph(),
    createdById,
  });
};
