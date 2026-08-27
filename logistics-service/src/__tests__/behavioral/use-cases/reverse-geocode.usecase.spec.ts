import { ReverseGeocodeUseCase } from '../../../application/use-cases/reverse-geocode.use-case';
import { IGeocodingService } from '../../../application/contracts/geocoding.service.interface';

describe('ReverseGeocodeUseCase', () => {
  let useCase: ReverseGeocodeUseCase;
  let geocodingService: jest.Mocked<IGeocodingService>;

  beforeEach(() => {
    geocodingService = {
      geocode: jest.fn(),
      reverseGeocode: jest.fn(),
    } as any;

    useCase = new ReverseGeocodeUseCase(geocodingService);
  });

  it('should successfully resolve coordinates to formatted address string', async () => {
    const mockAddress = 'Cairo, Egypt';
    geocodingService.reverseGeocode.mockResolvedValue(mockAddress);

    const result = await useCase.execute(30.0444, 31.2357);

    expect(result).toBe(mockAddress);
    expect(geocodingService.reverseGeocode).toHaveBeenCalledWith(30.0444, 31.2357);
  });
});
