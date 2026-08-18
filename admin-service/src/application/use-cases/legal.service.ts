import { Injectable, Logger } from '@nestjs/common';
import { promises as fs } from 'fs';
import { join } from 'path';
import { marked } from 'marked';

@Injectable()
export class LegalService {
  private readonly logger = new Logger(LegalService.name);

  async getLegalDocument(doc: string, lang: string): Promise<string> {
    if (doc !== 'privacy' && doc !== 'terms') {
      throw new Error('Unsupported document');
    }
    if (lang !== 'en' && lang !== 'ar') {
      throw new Error('Unsupported language');
    }

    // In a containerized microservice, process.cwd() is /app/microservices/admin-service
    // We copied content to /app/microservices/admin-service/content
    const filePath = join(process.cwd(), 'content', `${doc}.${lang}.md`);
    try {
      await fs.access(filePath);
    } catch {
      this.logger.warn(`[LegalService] File not found: ${filePath}`);
      throw new Error('Document not found');
    }

    const markdown = await fs.readFile(filePath, 'utf8');
    const htmlContent = await marked.parse(markdown);
    
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    const title = doc === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions';
    return this.wrapInLayout(htmlContent, lang, dir, title);
  }

  private wrapInLayout(content: string, lang: string, dir: 'ltr' | 'rtl', title: string): string {
    return `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    :root { --color-bg: #ffffff; --color-text: #2d3748; --color-primary: #3182ce; --max-width: 720px; }
    @media (prefers-color-scheme: dark) { :root { --color-bg: #1a202c; --color-text: #e2e8f0; --color-primary: #63b3ed; } }
    body { font-family: sans-serif; line-height: 1.6; max-width: var(--max-width); margin: 0 auto; padding: 2rem 1.25rem; background-color: var(--color-bg); color: var(--color-text); text-align: start; }
    h1, h2, h3 { font-weight: 700; line-height: 1.25; margin-top: 1.5em; margin-bottom: 0.5em; text-align: start; }
    h1 { font-size: 2rem; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.3em; }
    p, ul, ol { margin-top: 0; margin-bottom: 1rem; text-align: start; }
    a { color: var(--color-primary); text-decoration: none; }
  </style>
</head>
<body>${content}</body>
</html>`;
  }
}
