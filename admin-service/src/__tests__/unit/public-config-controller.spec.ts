import { PublicConfigController } from '../../api/controllers/public-config.controller';
import { SystemConfigQueryService } from '../../application/queries/system-config-query.service';
import { UserCountry } from '@shared/domain/enums';

describe('PublicConfigController (Unit)', () => {
  let queryService: jest.Mocked<SystemConfigQueryService>;
  let controller: PublicConfigController;

  beforeEach(() => {
    queryService = {
      getPublicConfig: jest.fn(),
    } as any;

    controller = new PublicConfigController(queryService);
  });

  describe('getPublicConfig', () => {
    it('should return public configurations from query service when country is provided', async () => {
      const mockResult = {
        MINIMUM_ORDER_AMOUNT: '200000',
      };
      queryService.getPublicConfig.mockResolvedValue(mockResult);

      const result = await controller.getPublicConfig(UserCountry.SA);

      expect(result).toEqual(mockResult);
      expect(queryService.getPublicConfig).toHaveBeenCalledWith(UserCountry.SA);
    });

    it('should default to EG when country parameter is omitted', async () => {
      const mockResult = {
        MINIMUM_ORDER_AMOUNT: '200000',
      };
      queryService.getPublicConfig.mockResolvedValue(mockResult);

      const result = await controller.getPublicConfig();

      expect(result).toEqual(mockResult);
      expect(queryService.getPublicConfig).toHaveBeenCalledWith(UserCountry.EG);
    });
  });
});
