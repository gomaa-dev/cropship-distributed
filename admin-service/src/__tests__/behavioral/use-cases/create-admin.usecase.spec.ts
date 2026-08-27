import { AdminRole, PermissionScope, UserRole } from '@shared/domain/enums';
import { AdminId } from '@shared/domain/value-object/admin-id.vo';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import { ManageAdminUseCase } from '@modules/admin/application/use-cases/management/manage-admin.use-case';
import { AdminNotFoundException } from '@modules/admin/domain/exceptions/admin.exceptions';
import { Admin } from '@modules/admin/domain/models/admin.aggregate';

describe('ManageAdminUseCase', () => {
  let useCase: ManageAdminUseCase;
  let mockRepo: any;
  let mockUserGateway: any;

  beforeEach(() => {
    mockRepo = {
      findById: jest.fn(),
      findByUserId: jest.fn(),
      save: jest.fn(),
    };
    mockUserGateway = {
      getOrCreateUserByEmail: jest.fn(),
      forceLogout: jest.fn(),
      resetPassword: jest.fn(),
    };
    useCase = new ManageAdminUseCase(mockRepo, mockUserGateway);
  });

  describe('create', () => {
    it('should successfully create an admin', async () => {
      mockUserGateway.getOrCreateUserByEmail.mockResolvedValue({
        id: 'user-123',
        email: 'test@cropship.com',
        name: 'Test Admin',
        role: UserRole.ADMIN,
      });
      mockRepo.findByUserId.mockResolvedValue(null);

      const command = {
        email: 'test@cropship.com',
        name: 'Test Admin',
        role: AdminRole.SUPPORT,
        actorId: 'admin-123',
      };

      const result = await useCase.create(command);

      expect(result).toBeDefined();
      expect(mockRepo.save).toHaveBeenCalled();
    });
  });

  describe('updatePermissions', () => {
    it('should update permissions successfully', async () => {
      const admin = Admin.create({
        userId: UserId.create(),
        displayName: 'Test',
        role: AdminRole.VIEWER,
        createdBy: AdminId.create(),
      });
      mockRepo.findById.mockResolvedValue(admin);

      await useCase.updatePermissions('admin-123', [PermissionScope.CUSTOMER_EDIT], 'actor-123');

      expect(admin.hasPermission(PermissionScope.CUSTOMER_EDIT)).toBe(true);
      expect(mockRepo.save).toHaveBeenCalled();
    });

    it('should throw if admin not found', async () => {
      mockRepo.findById.mockResolvedValue(null);

      await expect(
        useCase.updatePermissions('admin-123', [PermissionScope.CUSTOMER_EDIT], 'actor-123'),
      ).rejects.toThrow(AdminNotFoundException);
    });
  });

  describe('forceLogout', () => {
    it('should call user gateway forceLogout', async () => {
      const admin = Admin.create({
        userId: UserId.create(),
        displayName: 'Test',
        role: AdminRole.SUPPORT,
        createdBy: AdminId.create(),
      });
      mockRepo.findById.mockResolvedValue(admin);

      await useCase.forceLogout('admin-123', 'actor-123', 'Security breach');

      expect(mockUserGateway.forceLogout).toHaveBeenCalledWith(
        expect.any(UserId),
        admin.userId,
        'Security breach',
      );
    });
  });
});
