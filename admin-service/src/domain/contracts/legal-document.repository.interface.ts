// @ts-nocheck
import { LegalDocument } from '../aggregates/legal-document.aggregate';
export interface ILegalDocumentRepository {
  save(doc: LegalDocument): Promise<void>;
  findById(id: string): Promise<LegalDocument | null>;
}

