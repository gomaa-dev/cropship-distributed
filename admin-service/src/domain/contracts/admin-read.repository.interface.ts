import { ListAdminsQueryDto } from '../../api/dtos/requests/admin-list.query.dto';
import { AdminListResponseDto, AdminResponseDto } from '../../api/dtos/responses/admin.dto';

export abstract class IAdminReadRepository {
  abstract getById(id: string): Promise<AdminResponseDto>;
  abstract getByUserId(userId: string): Promise<AdminResponseDto | null>;
  abstract list(query: ListAdminsQueryDto): Promise<AdminListResponseDto>;
  abstract findSubordinates(adminId: string): Promise<AdminResponseDto[]>;
}




