import { promises as fs } from 'fs';
import { LegalService } from '../../../application/services/legal.service';
import { ICacheService } from '@shared/modules/cache/interfaces/cache.service.interface';
import {
  UnsupportedDocumentException,
  UnsupportedLanguageException,
  LegalDocumentNotFoundException,
} from '../../../domain/exceptions/legal.exceptions';

describe('LegalService', () => {
  let service: LegalService;
  let cacheService: jest.Mocked<ICacheService>;

  beforeEach(() => {
    jest.clearAllMocks();

    cacheService = {
      get: jest.fn(),
      set: jest.fn(),
      delete: jest.fn(),
      isIPRateLimited: jest.fn(),
    } as any;

    service = new LegalService(cacheService);
  });

  describe('getLegalDocument', () => {
    it('should throw UnsupportedDocumentException if document is not privacy or terms', async () => {
      await expect(service.getLegalDocument('about', 'en')).rejects.toThrow(
        UnsupportedDocumentException,
      );
    });

    it('should throw UnsupportedLanguageException if language is not en or ar', async () => {
      await expect(service.getLegalDocument('privacy', 'fr')).rejects.toThrow(
        UnsupportedLanguageException,
      );
    });

    it('should return cached HTML directly on cache hit', async () => {
      const mockCachedHtml = '<html>Cached Policy</html>';
      cacheService.get.mockResolvedValue(mockCachedHtml);

      const result = await service.getLegalDocument('privacy', 'en');

      expect(cacheService.get).toHaveBeenCalledWith('legal:doc:privacy:en');
      expect(result).toBe(mockCachedHtml);
      expect(cacheService.set).not.toHaveBeenCalled();
    });

    it('should load, compile, cache, and return HTML on cache miss', async () => {
      cacheService.get.mockResolvedValue(null);

      // Spy on fs methods
      const accessSpy = jest.spyOn(fs, 'access').mockResolvedValue(undefined);
      const readFileSpy = jest.spyOn(fs, 'readFile').mockResolvedValue('# Test Policy\nThis is English content.');

      const result = await service.getLegalDocument('privacy', 'en');

      expect(accessSpy).toHaveBeenCalled();
      expect(readFileSpy).toHaveBeenCalled();
      expect(result).toContain('<html lang="en" dir="ltr">');
      expect(result).toContain('<h1>Test Policy</h1>');
      expect(result).toContain('<p>This is English content.</p>');
      expect(cacheService.set).toHaveBeenCalledWith(
        'legal:doc:privacy:en',
        expect.stringContaining('<h1>Test Policy</h1>'),
        3600,
      );

      accessSpy.mockRestore();
      readFileSpy.mockRestore();
    });

    it('should render RTL layout for Arabic requests', async () => {
      cacheService.get.mockResolvedValue(null);

      const accessSpy = jest.spyOn(fs, 'access').mockResolvedValue(undefined);
      const readFileSpy = jest.spyOn(fs, 'readFile').mockResolvedValue('# سياسة الخصوصية\nمحتوى عربي.');

      const result = await service.getLegalDocument('privacy', 'ar');

      expect(result).toContain('<html lang="ar" dir="rtl">');
      expect(result).toContain('<h1>سياسة الخصوصية</h1>');
      expect(result).toContain('<p>محتوى عربي.</p>');

      accessSpy.mockRestore();
      readFileSpy.mockRestore();
    });

    it('should throw LegalDocumentNotFoundException if markdown file is missing', async () => {
      cacheService.get.mockResolvedValue(null);

      const accessSpy = jest.spyOn(fs, 'access').mockRejectedValue(new Error('File not found'));

      await expect(service.getLegalDocument('privacy', 'en')).rejects.toThrow(
        LegalDocumentNotFoundException,
      );

      accessSpy.mockRestore();
    });

    it('should coalesce concurrent requests for the same document into a single file read (single-flight)', async () => {
      cacheService.get.mockResolvedValue(null);

      const accessSpy = jest.spyOn(fs, 'access').mockResolvedValue(undefined);
      
      // Delay reading file slightly to ensure concurrent requests trigger
      const readFileSpy = jest.spyOn(fs, 'readFile').mockImplementation(async () => {
        await new Promise(resolve => setTimeout(resolve, 50));
        return '# Deferred Title\nContent';
      });

      // Fire multiple requests concurrently
      const [res1, res2, res3] = await Promise.all([
        service.getLegalDocument('privacy', 'en'),
        service.getLegalDocument('privacy', 'en'),
        service.getLegalDocument('privacy', 'en'),
      ]);

      // Assert that all received the correct output
      expect(res1).toContain('<h1>Deferred Title</h1>');
      expect(res2).toBe(res1);
      expect(res3).toBe(res1);

      // Verify that fs.readFile was only invoked ONCE in total
      expect(readFileSpy).toHaveBeenCalledTimes(1);

      accessSpy.mockRestore();
      readFileSpy.mockRestore();
    });
  });
});
