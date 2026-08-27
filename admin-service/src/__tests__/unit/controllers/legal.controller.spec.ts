import { I18nContext } from 'nestjs-i18n';
import { LegalController } from '../../../api/controllers/legal.controller';
import { LegalService } from '../../../application/services/legal.service';

describe('LegalController', () => {
  let controller: LegalController;
  let legalService: jest.Mocked<LegalService>;

  beforeEach(() => {
    jest.clearAllMocks();

    legalService = {
      getLegalDocument: jest.fn(),
    } as any;

    controller = new LegalController(legalService);
  });

  describe('getLegalDoc', () => {
    it('should use lang query parameter if explicitly provided', async () => {
      legalService.getLegalDocument.mockResolvedValue('<html>Privacy Policy</html>');

      const result = await controller.getLegalDoc(
        { doc: 'privacy' },
        { lang: 'ar' },
      );

      expect(legalService.getLegalDocument).toHaveBeenCalledWith('privacy', 'ar');
      expect(result).toBe('<html>Privacy Policy</html>');
    });

    it('should fall back to I18nContext language if query parameter is omitted', async () => {
      jest.spyOn(I18nContext, 'current').mockReturnValue({ lang: 'ar' } as any);
      legalService.getLegalDocument.mockResolvedValue('<html>Terms</html>');

      const result = await controller.getLegalDoc(
        { doc: 'terms' },
        {},
      );

      expect(legalService.getLegalDocument).toHaveBeenCalledWith('terms', 'ar');
      expect(result).toBe('<html>Terms</html>');
    });

    it('should default to "en" if both query parameter and I18nContext are missing/undefined', async () => {
      jest.spyOn(I18nContext, 'current').mockReturnValue(undefined);
      legalService.getLegalDocument.mockResolvedValue('<html>Default English Terms</html>');

      const result = await controller.getLegalDoc(
        { doc: 'terms' },
        {},
      );

      expect(legalService.getLegalDocument).toHaveBeenCalledWith('terms', 'en');
      expect(result).toBe('<html>Default English Terms</html>');
    });
  });
});
