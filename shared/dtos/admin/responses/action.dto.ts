import { ActionType } from '@modules/admin/domain/enums/action-type.enum';

export interface AdminActionResponseDto {
  id: string;
  adminId: string;
  actionType: ActionType;
  targetType: string;
  targetId: string;
  reason: string | null;
  metadata: Record<string, any> | null;
  ipAddress: string | null;
  userAgent: string | null;
  success: boolean;
  errorMessage: string | null;
  createdAt: Date;
}

export interface AdminActionListResponseDto {
  items: AdminActionResponseDto[];
  total: number;
  page: number;
  limit: number;
}
