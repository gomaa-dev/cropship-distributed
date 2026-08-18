import { Controller, Get, Header, Param, Query } from '@nestjs/common';
import { LegalService } from '../../application/use-cases/legal.service';

@Controller('legal')
export class LegalController {
  constructor(private readonly legalService: LegalService) {}

  @Get(':doc')
  @Header('Content-Type', 'text/html')
  async getLegalDoc(
    @Param('doc') doc: string,
    @Query('lang') lang?: string,
  ): Promise<string> {
    const resolvedLang = lang || 'en';
    return this.legalService.getLegalDocument(doc, resolvedLang);
  }
}
