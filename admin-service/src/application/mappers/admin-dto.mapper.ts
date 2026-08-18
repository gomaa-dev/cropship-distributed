import { Admin } from '../../domain/aggregates/admin.aggregate';
import { AdminResponseDto } from '../../application/dtos/responses/admin.dto';

export class AdminDtoMapper {
  static toResponse(admin: any): AdminResponseDto {
    // Works for both aggregate and Prisma raw (if fields match)
    const data = admin instanceof Admin ? admin.toObject() : admin;

    return {
      id: data.id.toString(),
      userId: data.userId.toString(),
      displayName: data.displayName,
      avatarUrl: data.avatarUrl,
      role: data.role,
      permissions: data.permissions,
      departmentId: data.departmentId?.toString() || null,
      departmentName: data.department?.name || null,
      reportsToId: data.reportsToId?.toString() || null,
      reportsToName: data.reportsTo?.displayName || null,
      isActive: data.isActive,
      lastActiveAt: data.lastActiveAt,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
    };
  }
}


