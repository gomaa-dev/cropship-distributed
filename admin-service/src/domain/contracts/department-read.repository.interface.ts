export interface DepartmentResponseDto {
  id: string;
  name: string;
  description: string | null;
  escalationTimeoutMinutes: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export abstract class IDepartmentReadRepository {
  abstract list(): Promise<DepartmentResponseDto[]>;
  abstract getById(id: string): Promise<DepartmentResponseDto | null>;
}


