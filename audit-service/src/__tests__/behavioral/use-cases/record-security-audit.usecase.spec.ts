import { RecordSecurityAuditUseCase } from '@modules/audit/application/use-cases/record-security-audit.usecase';
import { IGeoIpGateway } from '@modules/audit/domain/contracts/geoip.gateway.interface';
import { ISecurityAuditRepository } from '@modules/audit/domain/contracts/security-audit.repository.interface';
import { Geolocation } from '@modules/audit/domain/value-objects/geolocation.vo';

describe('RecordSecurityAuditUseCase Behavioral', () => {
  let useCase: RecordSecurityAuditUseCase;
  let repository: jest.Mocked<ISecurityAuditRepository>;
  let geoIpGateway: jest.Mocked<IGeoIpGateway>;

  beforeEach(() => {
    repository = {
      save: jest.fn().mockResolvedValue(undefined),
    } as any;
    geoIpGateway = {
      resolve: jest.fn().mockResolvedValue(Geolocation.create('EG', 'Cairo')),
    } as any;
    useCase = new RecordSecurityAuditUseCase(repository, geoIpGateway);
  });

  it('should record security audit with geolocation', async () => {
    const command = {
      eventType: 'LOGIN_FAILED',
      userId: 'user-1',
      ipAddress: '197.1.1.1',
      userAgent: 'test-agent',
    };

    await useCase.execute(command);

    expect(geoIpGateway.resolve).toHaveBeenCalled();
    expect(repository.save).toHaveBeenCalled();
    const savedAudit = repository.save.mock.calls[0][0];
    expect(savedAudit.geolocation.country).toBe('EG');
  });

  it('should proceed even if geolocation fails', async () => {
    geoIpGateway.resolve.mockResolvedValue(null);
    const command = {
      eventType: 'LOGIN_FAILED',
      userId: 'user-1',
      ipAddress: '197.1.1.1',
      userAgent: 'test-agent',
    };

    await useCase.execute(command);

    expect(repository.save).toHaveBeenCalled();
    const savedAudit = repository.save.mock.calls[0][0];
    expect(savedAudit.geolocation).toBeNull();
  });
});
