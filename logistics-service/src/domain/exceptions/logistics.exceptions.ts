import { DomainException } from '@shared/domain/base/domain-exception.base';

export abstract class LogisticsDomainException extends DomainException {
  constructor(i18nKey: string, metadata: Record<string, any> = {}) {
    super(i18nKey, metadata);
  }
}

export class DriverNotAvailableException extends LogisticsDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.logistics.driver_not_available', metadata);
  }
}

export class InvalidStateTransitionException extends LogisticsDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.logistics.invalid_state_transition', metadata);
  }
}

export class DeliveryNotFoundException extends LogisticsDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.logistics.delivery_not_found', metadata);
  }
}

export class MaxAttemptsExceededException extends LogisticsDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.logistics.max_attempts_exceeded', metadata);
  }
}

export class DriverAlreadyExistsException extends LogisticsDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.logistics.driver_already_exists', metadata);
  }
}

export class InvalidDriverCapacityException extends LogisticsDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.logistics.invalid_driver_capacity', metadata);
  }
}

export class InvalidAttemptNumberException extends LogisticsDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.logistics.invalid_attempt_number', metadata);
  }
}

export class DriverNotFoundException extends LogisticsDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.logistics.driver_not_found', metadata);
  }
}

