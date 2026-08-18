import { AdminDepartment } from '../aggregates/admin-department.entity';
import { DepartmentId } from '../value-objects/department-id.vo';

export abstract class IDepartmentRepository {
  abstract save(department: AdminDepartment): Promise<void>;
  abstract findById(id: DepartmentId): Promise<AdminDepartment | null>;
  abstract exists(id: DepartmentId): Promise<boolean>;
}



