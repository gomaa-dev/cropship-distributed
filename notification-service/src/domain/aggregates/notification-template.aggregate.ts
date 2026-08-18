import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';

import { NotificationPriority } from '@shared/domain/enums';

import { TemplateId } from './value-objects/template-id.vo';
import { NotificationTemplateTranslation } from './notification-template-translation.entity';

/**
 * NotificationTemplate Domain Model
 * Represents a reusable notification template with Handlebars/Mustache support
 */
export interface NotificationTemplateProps {
  id: TemplateId;
  name: string;
  eventCode: string;
  priority: NotificationPriority;
  channels: string[] | null; // e.g., ["EMAIL", "IN_APP"]
  category: string | null;
  actionUrlPattern: string | null;
  isMandatory: boolean;
  isActive: boolean;
  version: number;
  createdAt: Date;
  updatedAt: Date;
  translations: NotificationTemplateTranslation[];
}

export interface CreateNotificationTemplateProps {
  name: string;
  eventCode: string;
  priority?: NotificationPriority;
  channels?: string[] | null;
  category?: string | null;
  actionUrlPattern?: string | null;
  isMandatory?: boolean;
  isActive?: boolean;
  translations?: { locale: string; title: string; body: string }[];
}

export interface UpdateNotificationTemplateProps {
  name?: string;
  priority?: NotificationPriority;
  channels?: string[] | null;
  category?: string | null;
  actionUrlPattern?: string | null;
  isMandatory?: boolean;
  isActive?: boolean;
}

export class NotificationTemplate extends BaseAggregateRoot<NotificationTemplateProps> {
  private _props: NotificationTemplateProps;

  private constructor(props: NotificationTemplateProps) {
    super();
    this._props = props;
    this.hydrateVersion(props.version);
  }

  // ==================== PERSISTENCE PROTOCOL ====================

  getOriginalState(): NotificationTemplateProps {
    return {
      ...this._props,
      channels: this._props.channels ? [...this._props.channels] : null,
      translations: [...this._props.translations],
    };
  }

  /**
   * Create a new template
   */
  static create(command: CreateNotificationTemplateProps): NotificationTemplate {
    const now = new Date();
    const id = TemplateId.create();
    
    const translations = (command.translations || []).map(t => 
      NotificationTemplateTranslation.create({
        templateId: id,
        locale: t.locale,
        title: t.title,
        body: t.body,
      })
    );

    return new NotificationTemplate({
      id,
      name: command.name,
      eventCode: command.eventCode,
      priority: command.priority ?? NotificationPriority.NORMAL,
      channels: command.channels ?? null,
      category: command.category ?? null,
      actionUrlPattern: command.actionUrlPattern ?? null,
      isMandatory: command.isMandatory ?? false,
      isActive: command.isActive ?? true,
      version: 1,
      createdAt: now,
      updatedAt: now,
      translations,
    });
  }

  /**
   * Rehydrate from persistence
   */
  static rehydrate(props: NotificationTemplateProps): NotificationTemplate {
    return new NotificationTemplate(props);
  }

  /**
   * Update template properties
   */
  update(command: UpdateNotificationTemplateProps): void {
    if (command.name !== undefined) this._props.name = command.name;
    if (command.priority !== undefined) this._props.priority = command.priority;
    if (command.channels !== undefined) this._props.channels = command.channels;
    if (command.category !== undefined) this._props.category = command.category;
    if (command.actionUrlPattern !== undefined)
      this._props.actionUrlPattern = command.actionUrlPattern;
    if (command.isMandatory !== undefined) this._props.isMandatory = command.isMandatory;
    if (command.isActive !== undefined) this._props.isActive = command.isActive;

    this._props.version += 1;
    this._props.updatedAt = new Date();
  }

  updateTranslation(locale: string, title: string, body: string): void {
    const existing = this._props.translations.find(t => t.locale === locale);
    if (existing) {
      // Re-create to trigger change detection in repository if needed, 
      // or just mutate if that's the pattern. 
      // Here we replace the instance.
      const index = this._props.translations.indexOf(existing);
      this._props.translations[index] = NotificationTemplateTranslation.rehydrate({
        ...existing.toObject(),
        title,
        body,
        updatedAt: new Date(),
      });
    } else {
      this._props.translations.push(
        NotificationTemplateTranslation.create({
          templateId: this.id,
          locale,
          title,
          body,
        })
      );
    }
    this._props.updatedAt = new Date();
  }

  getTranslation(locale: string): NotificationTemplateTranslation | null {
    return this._props.translations.find(t => t.locale === locale) || 
           this._props.translations.find(t => t.locale === 'en') || 
           this._props.translations[0] || 
           null;
  }

  /**
   * Deactivate template
   */
  deactivate(): void {
    this._props.isActive = false;
    this._props.updatedAt = new Date();
  }

  /**
   * Activate template
   */
  activate(): void {
    this._props.isActive = true;
    this._props.updatedAt = new Date();
  }

  /**
   * Check if template is active and ready to use
   */
  isUsable(): boolean {
    return this._props.isActive;
  }

  /**
   * Check if template supports a specific channel
   */
  supportsChannel(channel: string): boolean {
    if (!this._props.channels) {
      return true; // No channel restriction
    }
    return this._props.channels.includes(channel.toUpperCase());
  }

  /**
   * Get template variables (placeholder extraction)
   * Extracts {{variable}} patterns from title and body of all translations
   */
  getRequiredVariables(): string[] {
    const pattern = /\{\{(\w+)\}\}/g;
    const variables = new Set<string>();

    for (const translation of this._props.translations) {
      let match;
      const combinedText = `${translation.title} ${translation.body}`;
      while ((match = pattern.exec(combinedText)) !== null) {
        variables.add(match[1]);
      }
    }

    return Array.from(variables);
  }

  // Getters
  override get id(): TemplateId {
    return this._props.id;
  }

  get name(): string {
    return this._props.name;
  }

  get eventCode(): string {
    return this._props.eventCode;
  }

  get priority(): NotificationPriority {
    return this._props.priority;
  }

  get channels(): string[] | null {
    return this._props.channels ? [...this._props.channels] : null;
  }

  get category(): string | null {
    return this._props.category;
  }

  get actionUrlPattern(): string | null {
    return this._props.actionUrlPattern;
  }

  get isMandatory(): boolean {
    return this._props.isMandatory;
  }

  get isActive(): boolean {
    return this._props.isActive;
  }

  get translations(): ReadonlyArray<NotificationTemplateTranslation> {
    return [...this._props.translations];
  }

  override get version(): number {
    return this._props.version;
  }

  get createdAt(): Date {
    return new Date(this._props.createdAt);
  }

  get updatedAt(): Date {
    return new Date(this._props.updatedAt);
  }

  /**
   * Convert to plain object for serialization
   */
  toObject(): NotificationTemplateProps {
    return {
      ...this._props,
      id: this.id,
      channels: this.channels,
      translations: [...this._props.translations],
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}

