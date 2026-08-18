// @ts-nocheck
import { AdminDepartment } from '../aggregates/admin-department.aggregate';
export interface IAdminDepartmentRepository {
  save(dept: AdminDepartment): Promise<void>;
  findById(id: string): Promise<AdminDepartment | null>;
}

