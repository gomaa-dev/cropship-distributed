import { GeocodeAddressUseCase } from '../../../application/use-cases/geocode-address.use-case';
import { IGeocodingService } from '../../../application/contracts/geocoding.service.interface';

describe('GeocodeAddressUseCase', () => {
  let useCase: GeocodeAddressUseCase;
  let geocodingService: jest.Mocked<IGeocodingService>;

  beforeEach(() => {
    geocodingService = {
      geocode: jest.fn(),
      reverseGeocode: jest.fn(),
    } as any;

    useCase = new GeocodeAddressUseCase(geocodingService);
  });

  it('should successfully resolve coordinates for address', async () => {
    const mockResult = { lat: 30.0444, lng: 31.2357, formattedAddress: 'Cairo, Egypt' };
    geocodingService.geocode.mockResolvedValue(mockResult);

    const result = await useCase.execute('Cairo, Egypt');

    expect(result).toEqual(mockResult);
    expect(geocodingService.geocode).toHaveBeenCalledWith('Cairo, Egypt');
  });
});
