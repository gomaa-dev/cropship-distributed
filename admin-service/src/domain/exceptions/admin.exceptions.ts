import { DomainException } from '@shared/domain/base/domain-exception.base';

export abstract class AdminDomainException extends DomainException {
  constructor(i18nKey: string, metadata: Record<string, any> = {}) {
    super(i18nKey, metadata);
  }
}

export class AdminNotFoundException extends AdminDomainException {
  constructor(id: string) {
    super('errors.admin.admin_not_found', { id });
  }
}

export class InsufficientPermissionsException extends AdminDomainException {
  constructor(scope: string) {
    super('errors.admin.insufficient_permissions', { scope });
  }
}

export class AdminExistsException extends AdminDomainException {
  constructor(userId: string) {
    super('errors.admin.admin_exists', { userId });
  }
}

export class CaseNotFoundException extends AdminDomainException {
  constructor(id: string) {
    super('errors.admin.case_not_found', { id });
  }
}

export class InvalidStatusTransitionException extends AdminDomainException {
  constructor(from: string | null, to: string) {
    super('errors.admin.invalid_status_transition', { from, to });
  }
}

export class DepartmentNotFoundException extends AdminDomainException {
  constructor(id: string) {
    super('errors.admin.department_not_found', { id });
  }
}

export class InvalidAdminManagementCommandException extends AdminDomainException {
  constructor(message: string) {
    super('errors.admin.invalid_management_command', { internalMessage: message });
  }
}


