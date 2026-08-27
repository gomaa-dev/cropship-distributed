import { CreateCaseUseCase } from '@modules/admin/application/use-cases/case/create-case.use-case';
import { CaseType, CasePriority } from '@modules/admin/domain/enums/case-status.enum';

describe('CreateCaseUseCase (Behavioral)', () => {
  let useCase: CreateCaseUseCase;
  let mockCaseRepo: any;
  let mockDeptRepo: any;

  beforeEach(() => {
    mockCaseRepo = {
      save: jest.fn(),
    };
    mockDeptRepo = {
      findById: jest.fn(),
    };
    useCase = new CreateCaseUseCase(mockCaseRepo, mockDeptRepo);
  });

  it('should successfully create a case without department', async () => {
    const command = {
      type: CaseType.GENERAL_INQUIRY,
      priority: CasePriority.NORMAL,
      subjectType: 'CUSTOMER',
      subjectId: 'cust-123',
      title: 'Missing items',
      description: 'Items are missing from my order',
      createdById: 'admin-1',
    };

    const result = await useCase.execute(command);

    expect(result.title).toBe('Missing items');
    expect(mockCaseRepo.save).toHaveBeenCalled();
  });

  it('should successfully create a case with department and SLA', async () => {
    mockDeptRepo.findById.mockResolvedValue({
      escalationTimeoutMinutes: 60,
    });

    const command = {
      type: CaseType.GENERAL_INQUIRY,
      priority: CasePriority.NORMAL,
      subjectType: 'CUSTOMER',
      subjectId: 'cust-123',
      title: 'Missing items',
      description: 'Items are missing from my order',
      createdById: 'admin-1',
      departmentId: 'dept-123',
    };

    const result = await useCase.execute(command);

    expect(result.slaDeadline).toBeDefined();
    expect(mockCaseRepo.save).toHaveBeenCalled();
  });
});
