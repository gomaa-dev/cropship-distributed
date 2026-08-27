import { AdminRole } from '../../../modules/admin/internal/domain/enums/admin-role.enum';
import { Admin } from '../../../modules/admin/internal/domain/models/admin.aggregate';
import { AdminId } from '../../domain/value-object/admin-id.vo';
import { UserId } from '../../domain/value-object/user-id.vo';
import { faker } from '../utils/faker';

export const createTestAdmin = (
  overrides: Partial<{
    userId: string;
    displayName: string;
    role: AdminRole;
    createdBy: string;
  }> = {},
): Admin => {
  const userId = overrides.userId
    ? UserId.fromString(overrides.userId)
    : UserId.fromString(faker.string.uuid());

  const createdBy = overrides.createdBy
    ? AdminId.fromString(overrides.createdBy)
    : AdminId.create();

  return Admin.create({
    userId,
    displayName: overrides.displayName ?? faker.person.fullName(),
    role: overrides.role ?? AdminRole.SUPPORT,
    createdBy,
  });
};
