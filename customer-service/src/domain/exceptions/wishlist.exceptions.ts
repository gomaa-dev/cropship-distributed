import { DomainException } from '@shared/domain/base/domain-exception.base';

export abstract class WishlistDomainException extends DomainException {
  constructor(i18nKey: string, metadata: Record<string, any> = {}) {
    super(i18nKey, metadata);
  }
}

export class WishlistItemAlreadyExistsException extends WishlistDomainException {
  constructor(userId: string, productId: string) {
    super('errors.wishlist.item_already_exists', { userId, productId });
  }
}

export class WishlistItemNotFoundException extends WishlistDomainException {
  constructor(userId: string, productId: string) {
    super('errors.wishlist.item_not_found', { userId, productId });
  }
}

