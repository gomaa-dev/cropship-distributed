export abstract class DomainException extends Error {
  public readonly i18nKey: string;
  public readonly metadata: Record<string, any>;

  constructor(i18nKey: string, metadata: Record<string, any> = {}) {
    // Pass empty string as we don't use the raw message for localized exceptions
    super('');
    this.i18nKey = i18nKey;
    this.metadata = metadata;
    this.name = this.constructor.name;
    
    // Maintain stack trace for logging
    Error.captureStackTrace(this, this.constructor);
  }
}
