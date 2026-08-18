import { DomainException } from '@shared/domain/base/domain-exception.base';

export abstract class CategoryDomainException extends DomainException {
  constructor(i18nKey: string, metadata: Record<string, any> = {}) {
    super(i18nKey, metadata);
  }
}

export class CategoryNotFoundException extends CategoryDomainException {
  constructor(id: string) {
    super('errors.category.category_not_found', { id });
  }
}

export class CategoryNotFoundBySlugException extends CategoryDomainException {
  constructor(slug: string) {
    super('errors.category.category_not_found_by_slug', { slug });
  }
}

export class CategoryAlreadyExistsException extends CategoryDomainException {
  constructor(identifier: string) {
    super('errors.category.category_already_exists', { identifier });
  }
}

export class ParentCategoryNotFoundException extends CategoryDomainException {
  constructor(id: string) {
    super('errors.category.parent_category_not_found', { id });
  }
}

