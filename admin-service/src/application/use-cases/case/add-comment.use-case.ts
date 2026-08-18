import { Injectable } from '@nestjs/common';
import { CaseNotFoundException } from '../../../domain/exceptions/admin.exceptions';
import { CaseId } from '../../../domain/value-objects/case-id.vo';
import { ICaseRepository } from '../../../domain/contracts/case.repository.interface';

export interface AddCommentCommand {
  caseId: string;
  content: string;
  authorId: string;
  authorName: string;
  isInternal?: boolean;
  attachments?: string[];
}

@Injectable()
export class AddCommentUseCase {
  constructor(private readonly caseRepository: ICaseRepository) {}

  async execute(command: AddCommentCommand): Promise<void> {
    const adminCase = await this.caseRepository.findById(CaseId.fromString(command.caseId));
    if (!adminCase) {
      throw new CaseNotFoundException(command.caseId);
    }

    adminCase.addComment(
      command.content,
      command.authorId,
      command.authorName,
      command.isInternal,
      command.attachments,
    );

    await this.caseRepository.save(adminCase);
  }
}




