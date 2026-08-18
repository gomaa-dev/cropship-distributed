import { DomainException } from '@shared/domain/base/domain-exception.base';

export abstract class NotificationDomainException extends DomainException {
  constructor(i18nKey: string, metadata: Record<string, any> = {}) {
    super(i18nKey, metadata);
  }
}

export class TemplateExistsException extends NotificationDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.notification.template_exists', metadata);
  }
}

export class NotificationTemplateNotFoundException extends NotificationDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.notification.template_not_found', metadata);
  }
}

export class NotificationInvalidStateException extends NotificationDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.notification.invalid_state', metadata);
  }
}

export class NotificationInvariantViolationException extends NotificationDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.notification.invariant_violation', metadata);
  }
}

export class NotificationNotFoundException extends NotificationDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.notification.notification_not_found', metadata);
  }
}

export class NotificationDispatchNotFoundException extends NotificationDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.notification.dispatch_not_found', metadata);
  }
}

export class NotificationMissingDataException extends NotificationDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.notification.missing_data', metadata);
  }
}

export class InvalidEventCodeException extends NotificationDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.notification.invalid_event_code', metadata);
  }
}

export class NotificationForbiddenException extends NotificationDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.notification.forbidden', metadata);
  }
}

export class PushNotificationException extends NotificationDomainException {
  constructor(message: string, metadata: Record<string, any> = {}) {
    super('errors.notification.push_error', { ...metadata, message });
  }
}

export class SmsProviderException extends NotificationDomainException {
  constructor(message: string, metadata: Record<string, any> = {}) {
    super('errors.notification.sms_error', { ...metadata, message });
  }
}

export class EmailProviderException extends NotificationDomainException {
  constructor(message: string, metadata: Record<string, any> = {}) {
    super('errors.notification.email_error', { ...metadata, message });
  }
}

export class WhatsAppProviderException extends NotificationDomainException {
  constructor(message: string, metadata: Record<string, any> = {}) {
    super('errors.notification.whatsapp_error', { ...metadata, message });
  }
}

