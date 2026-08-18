// @ts-nocheck
import { AdminCase } from '../aggregates/admin-case.aggregate';
export interface IAdminCaseRepository {
  save(adminCase: AdminCase): Promise<void>;
  findById(id: string): Promise<AdminCase | null>;
}

