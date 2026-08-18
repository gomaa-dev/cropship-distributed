import { DomainException } from '@shared/domain/base/domain-exception.base';

export abstract class AuditDomainException extends DomainException {
  constructor(i18nKey: string, metadata: Record<string, any> = {}) {
    super(i18nKey, metadata);
  }
}

export class UnauthorizedAuditAccessException extends AuditDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.audit.unauthorized_audit_access', metadata);
  }
}

export class TamperDetectedException extends AuditDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.audit.tamper_detected', metadata);
  }
}

export class ImmutabilityViolationException extends AuditDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.audit.immutability_violation', metadata);
  }
}

