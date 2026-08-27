import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { ICacheService } from '@shared/modules/cache/interfaces/cache.service.interface';
import { GeocodingService } from '../../../infra/services/geocoding.service';
import { I18nContext } from 'nestjs-i18n';
import {
  GeocodingApiKeyMissingException,
} from '../../../domain/exceptions/location.exceptions';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('GeocodingService', () => {
  let service: GeocodingService;
  let configService: jest.Mocked<ConfigService>;
  let cacheService: jest.Mocked<ICacheService>;

  beforeEach(() => {
    jest.clearAllMocks();
    
    configService = {
      get: jest.fn().mockReturnValue('mock-api-key'),
    } as any;

    cacheService = {
      get: jest.fn(),
      set: jest.fn(),
      delete: jest.fn(),
    } as any;

    service = new GeocodingService(configService, cacheService);
  });

  describe('geocode', () => {
    it('should throw GeocodingApiKeyMissingException if api key is missing', async () => {
      const serviceWithoutKey = new GeocodingService(
        { get: jest.fn().mockReturnValue(undefined) } as any,
        cacheService,
      );
      await expect(serviceWithoutKey.geocode('Cairo')).rejects.toThrow(
        GeocodingApiKeyMissingException,
      );
    });

    it('should return cached address if present (Arabic)', async () => {
      jest.spyOn(I18nContext, 'current').mockReturnValue({ lang: 'ar' } as any);
      const mockResult = { lat: 30.0444, lng: 31.2357, formattedAddress: 'القاهرة، مصر' };
      cacheService.get.mockResolvedValue(JSON.stringify(mockResult));

      const result = await service.geocode('Cairo');

      const addressB64 = Buffer.from('cairo').toString('base64');
      expect(cacheService.get).toHaveBeenCalledWith(`geocode:address:ar:${addressB64}`);
      expect(result).toEqual(mockResult);
      expect(mockedAxios.get).not.toHaveBeenCalled();
    });

    it('should fetch from Google API in Arabic if user language is ar', async () => {
      jest.spyOn(I18nContext, 'current').mockReturnValue({ lang: 'ar' } as any);
      cacheService.get.mockResolvedValue(null);

      const mockResponse = {
        data: {
          status: 'OK',
          results: [
            {
              geometry: { location: { lat: 30.0444, lng: 31.2357 } },
              formatted_address: 'القاهرة، مصر',
            },
          ],
        },
      };
      mockedAxios.get.mockResolvedValue(mockResponse);

      const result = await service.geocode('Cairo');

      const addressB64 = Buffer.from('cairo').toString('base64');
      expect(cacheService.get).toHaveBeenCalledWith(`geocode:address:ar:${addressB64}`);
      expect(mockedAxios.get).toHaveBeenCalledWith(
        'https://maps.googleapis.com/maps/api/geocode/json',
        {
          params: {
            address: 'Cairo',
            key: 'mock-api-key',
            language: 'ar',
          },
          timeout: 5000,
        },
      );
      expect(cacheService.set).toHaveBeenCalledWith(
        `geocode:address:ar:${addressB64}`,
        JSON.stringify(result),
        86400,
      );
      expect(result).toEqual({
        lat: 30.0444,
        lng: 31.2357,
        formattedAddress: 'القاهرة، مصر',
      });
    });

    it('should fetch from Google API in English if user language is en', async () => {
      jest.spyOn(I18nContext, 'current').mockReturnValue({ lang: 'en' } as any);
      cacheService.get.mockResolvedValue(null);

      const mockResponse = {
        data: {
          status: 'OK',
          results: [
            {
              geometry: { location: { lat: 30.0444, lng: 31.2357 } },
              formatted_address: 'Cairo, Egypt',
            },
          ],
        },
      };
      mockedAxios.get.mockResolvedValue(mockResponse);

      const result = await service.geocode('Cairo');

      const addressB64 = Buffer.from('cairo').toString('base64');
      expect(cacheService.get).toHaveBeenCalledWith(`geocode:address:en:${addressB64}`);
      expect(mockedAxios.get).toHaveBeenCalledWith(
        'https://maps.googleapis.com/maps/api/geocode/json',
        {
          params: {
            address: 'Cairo',
            key: 'mock-api-key',
            language: 'en',
          },
          timeout: 5000,
        },
      );
      expect(result).toEqual({
        lat: 30.0444,
        lng: 31.2357,
        formattedAddress: 'Cairo, Egypt',
      });
    });

    it('should default to English if I18nContext is not available', async () => {
      jest.spyOn(I18nContext, 'current').mockReturnValue(undefined);
      cacheService.get.mockResolvedValue(null);

      const mockResponse = {
        data: {
          status: 'OK',
          results: [
            {
              geometry: { location: { lat: 30.0444, lng: 31.2357 } },
              formatted_address: 'Cairo, Egypt',
            },
          ],
        },
      };
      mockedAxios.get.mockResolvedValue(mockResponse);

      await service.geocode('Cairo');

      expect(mockedAxios.get).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          params: expect.objectContaining({
            language: 'en',
          }),
        }),
      );
    });
  });

  describe('reverseGeocode', () => {
    it('should throw GeocodingApiKeyMissingException if api key is missing', async () => {
      const serviceWithoutKey = new GeocodingService(
        { get: jest.fn().mockReturnValue(undefined) } as any,
        cacheService,
      );
      await expect(serviceWithoutKey.reverseGeocode(30.0444, 31.2357)).rejects.toThrow(
        GeocodingApiKeyMissingException,
      );
    });

    it('should return cached coordinates address if present (Arabic)', async () => {
      jest.spyOn(I18nContext, 'current').mockReturnValue({ lang: 'ar' } as any);
      cacheService.get.mockResolvedValue('القاهرة، مصر');

      const result = await service.reverseGeocode(30.0444, 31.2357);

      expect(cacheService.get).toHaveBeenCalledWith('geocode:coords:ar:30.0444:31.2357');
      expect(result).toBe('القاهرة، مصر');
      expect(mockedAxios.get).not.toHaveBeenCalled();
    });

    it('should fetch coordinates from Google API in Arabic if user language is ar', async () => {
      jest.spyOn(I18nContext, 'current').mockReturnValue({ lang: 'ar' } as any);
      cacheService.get.mockResolvedValue(null);

      const mockResponse = {
        data: {
          status: 'OK',
          results: [
            {
              formatted_address: 'القاهرة، مصر',
            },
          ],
        },
      };
      mockedAxios.get.mockResolvedValue(mockResponse);

      const result = await service.reverseGeocode(30.0444, 31.2357);

      expect(cacheService.get).toHaveBeenCalledWith('geocode:coords:ar:30.0444:31.2357');
      expect(mockedAxios.get).toHaveBeenCalledWith(
        'https://maps.googleapis.com/maps/api/geocode/json',
        {
          params: {
            latlng: '30.0444,31.2357',
            key: 'mock-api-key',
            language: 'ar',
          },
          timeout: 5000,
        },
      );
      expect(cacheService.set).toHaveBeenCalledWith(
        'geocode:coords:ar:30.0444:31.2357',
        'القاهرة، مصر',
        86400,
      );
      expect(result).toBe('القاهرة، مصر');
    });

    it('should default to English if user language is not ar', async () => {
      jest.spyOn(I18nContext, 'current').mockReturnValue({ lang: 'fr' } as any);
      cacheService.get.mockResolvedValue(null);

      const mockResponse = {
        data: {
          status: 'OK',
          results: [
            {
              formatted_address: 'Cairo, Egypt',
            },
          ],
        },
      };
      mockedAxios.get.mockResolvedValue(mockResponse);

      await service.reverseGeocode(30.0444, 31.2357);

      expect(mockedAxios.get).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          params: expect.objectContaining({
            language: 'en',
          }),
        }),
      );
    });
  });
});
