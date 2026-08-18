import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { ILegalRepository } from '../../domain/contracts/legal.repository.interface';
import { LEGAL_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { LegalDocument } from '../../domain/aggregates/legal-document.aggregate';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class LegalService {
  constructor(
    @Inject(LEGAL_REPO_TOKEN) private readonly legalRepo: ILegalRepository,
  ) {}

  async createDocument(dto: { title: string; type: string; content: string }): Promise<LegalDocument> {
    const doc = new LegalDocument({
      id: uuidv4(),
      title: dto.title,
      type: dto.type,
      content: dto.content,
      version: 1,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    await this.legalRepo.save(doc);
    return doc;
  }

  async updateDocument(id: string, content: string): Promise<LegalDocument> {
    const doc = await this.legalRepo.findById(id);
    if (!doc) throw new NotFoundException('Legal document not found');
    doc.content = content;
    doc.version += 1;
    (doc as any).updatedAt = new Date();
    await this.legalRepo.save(doc);
    return doc;
  }

  async getActiveDocument(type: string): Promise<LegalDocument | null> {
    return this.legalRepo.findByType(type);
  }
}



