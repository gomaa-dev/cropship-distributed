import { CaseId } from '../value-objects/case-id.vo';
import { CommentId } from '../value-objects/comment-id.vo';

export interface CaseCommentProps {
  id: CommentId;
  caseId: CaseId;
  content: string;
  isInternal: boolean;
  attachments: string[] | null;
  authorId: string;
  authorName: string;
  createdAt: Date;
}

export class CaseComment {
  private constructor(private readonly _props: CaseCommentProps) {}

  static create(data: {
    caseId: CaseId;
    content: string;
    isInternal: boolean;
    authorId: string;
    authorName: string;
    attachments?: string[];
  }): CaseComment {
    return new CaseComment({
      id: CommentId.create(),
      caseId: data.caseId,
      content: data.content,
      isInternal: data.isInternal,
      authorId: data.authorId,
      authorName: data.authorName,
      attachments: data.attachments || null,
      createdAt: new Date(),
    });
  }

  static rehydrate(props: CaseCommentProps): CaseComment {
    return new CaseComment(props);
  }

  get id(): CommentId {
    return this._props.id;
  }

  get caseId(): CaseId {
    return this._props.caseId;
  }

  get content(): string {
    return this._props.content;
  }

  get isInternal(): boolean {
    return this._props.isInternal;
  }

  get authorId(): string {
    return this._props.authorId;
  }

  get authorName(): string {
    return this._props.authorName;
  }

  get attachments(): string[] | null {
    return this._props.attachments;
  }

  get createdAt(): Date {
    return this._props.createdAt;
  }

  toObject(): CaseCommentProps {
    return { ...this._props };
  }
}

