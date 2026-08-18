import { AdminDepartmentSchema } from 'generated/zod';
import { DepartmentId } from '../../../domain/value-objects/department-id.vo';
import { AdminDepartment, AdminDepartmentProps } from '../../../domain/aggregates/admin-department.entity';

export class DepartmentPersistenceMapper {
  static toDomain(raw: any): AdminDepartment {
    const validated = AdminDepartmentSchema.parse(raw);

    const props: AdminDepartmentProps = {
      id: DepartmentId.fromString(validated.id),
      name: validated.name,
      description: validated.description,
      escalationTimeoutMinutes: validated.escalationTimeoutMinutes,
      isActive: validated.isActive,
      createdAt: validated.createdAt,
      updatedAt: validated.updatedAt,
      version: validated.version,
    };

    return AdminDepartment.rehydrate(props);
  }

  static toPersistence(department: AdminDepartment): any {
        return {
          id: department.id.toString(),
          name: department.name,
          description: department.description,
          escalationTimeoutMinutes: department.escalationTimeoutMinutes,
          isActive: department.isActive,
          createdAt: department.createdAt,
          updatedAt: department.updatedAt,
          version: department.version,
        };
  }
}
