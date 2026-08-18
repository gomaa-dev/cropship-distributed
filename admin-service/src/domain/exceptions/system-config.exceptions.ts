export abstract class SystemConfigDomainException extends Error {
  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class ConfigNotFoundException extends SystemConfigDomainException {
  constructor(key: string, country: string | null) {
    super(`Configuration key "${key}" not found for country "${country ?? 'global'}".`);
  }
}

export class ConfigTypeMismatchException extends SystemConfigDomainException {
  constructor(key: string, expectedType: string, actualType: string) {
    super(`Configuration key "${key}" is of type "${actualType}", but requested as "${expectedType}".`);
  }
}

export class DuplicateConfigException extends SystemConfigDomainException {
  constructor(key: string, country: string | null) {
    super(`Configuration key "${key}" already exists for country "${country ?? 'global'}".`);
  }
}

export class InvalidConfigValueException extends SystemConfigDomainException {
  constructor(message: string) {
    super(message);
  }
}

export class ConcurrencyException extends SystemConfigDomainException {
  constructor(message: string = 'Concurrency conflict detected while updating configuration.') {
    super(message);
  }
}

