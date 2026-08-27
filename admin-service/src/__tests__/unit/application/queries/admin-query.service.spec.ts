import { AdminQueryService } from '@modules/admin/application/queries/admin-query.service';
import { AdminRole } from '@shared/domain/enums';
import { AdminNotFoundException } from '@modules/admin/domain/exceptions/admin.exceptions';

describe('AdminQueryService', () => {
  let service: AdminQueryService;
  let adminReadRepo: any;
  let actionReadRepo: any;
  let caseReadRepo: any;

  beforeEach(() => {
    adminReadRepo = {
      getById: jest.fn(),
      getByUserId: jest.fn(),
      list: jest.fn(),
      findSubordinates: jest.fn(),
    };
    actionReadRepo = {
      findByParams: jest.fn(),
    };
    caseReadRepo = {
      findActiveByAssigneeIds: jest.fn(),
      findByAssigneeId: jest.fn(),
    };
    service = new AdminQueryService(adminReadRepo, actionReadRepo, caseReadRepo);
  });

  describe('getById', () => {
    it('should return admin if found', async () => {
      const mockAdmin = {
        id: 'admin-1',
        userId: 'user-1',
        displayName: 'Test',
        role: AdminRole.SUPPORT,
        permissions: [],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      adminReadRepo.getById.mockResolvedValue(mockAdmin);

      const result = await service.getById('admin-1');

      expect(result.id).toBe('admin-1');
      expect(adminReadRepo.getById).toHaveBeenCalledWith('admin-1');
    });

    it('should throw exception if repo throws', async () => {
      adminReadRepo.getById.mockRejectedValue(new AdminNotFoundException('invalid'));

      await expect(service.getById('invalid')).rejects.toThrow(AdminNotFoundException);
    });
  });

  describe('getAdmins', () => {
    it('should return paginated admins with filters', async () => {
      adminReadRepo.list.mockResolvedValue({ items: [], total: 0, page: 1, limit: 10 });

      const query = {
        page: 1,
        limit: 10,
        role: AdminRole.OPERATIONS,
        isActive: true,
      };
      const result = await service.getAdmins(query);

      expect(result.items).toEqual([]);
      expect(adminReadRepo.list).toHaveBeenCalledWith(query);
    });
  });
});
