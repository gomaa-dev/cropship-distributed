import { AdminId } from '@admin/domain/value-objects/admin-id.vo';
import { AdminCase } from '../aggregates/admin-case.aggregate';
import { CaseId } from '../value-objects/case-id.vo';

export abstract class ICaseRepository {
  abstract save(adminCase: AdminCase): Promise<void>;
  abstract findById(id: CaseId): Promise<AdminCase | null>;
  abstract findByAssigneeId(
    adminId: AdminId,
    page?: number,
    limit?: number,
  ): Promise<{ items: AdminCase[]; total: number }>;
  abstract findActiveByAssigneeIds(ids: AdminId[]): Promise<AdminCase[]>;
  abstract delete(id: CaseId, version: number): Promise<void>;
  abstract exists(id: CaseId): Promise<boolean>;
}



