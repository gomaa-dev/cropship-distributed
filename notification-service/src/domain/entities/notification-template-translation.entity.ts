import { TemplateId } from '../aggregates/value-objects/template-id.vo';

export interface NotificationTemplateTranslationProps {
  id: string;
  templateId: TemplateId;
  locale: string;
  title: string;
  body: string;
  createdAt: Date;
  updatedAt: Date;
}

export class NotificationTemplateTranslation {
  private constructor(private readonly _props: NotificationTemplateTranslationProps) {}

  static create(props: {
    templateId: TemplateId;
    locale: string;
    title: string;
    body: string;
  }): NotificationTemplateTranslation {
    const now = new Date();
    return new NotificationTemplateTranslation({
      id: crypto.randomUUID(),
      ...props,
      createdAt: now,
      updatedAt: now,
    });
  }

  static rehydrate(props: NotificationTemplateTranslationProps): NotificationTemplateTranslation {
    return new NotificationTemplateTranslation(props);
  }

  get id(): string {
    return this._props.id;
  }

  get templateId(): TemplateId {
    return this._props.templateId;
  }

  get locale(): string {
    return this._props.locale;
  }

  get title(): string {
    return this._props.title;
  }

  get body(): string {
    return this._props.body;
  }

  get createdAt(): Date {
    return this._props.createdAt;
  }

  get updatedAt(): Date {
    return this._props.updatedAt;
  }

  toObject(): NotificationTemplateTranslationProps {
    return { ...this._props };
  }
}

