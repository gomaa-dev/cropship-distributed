import { UserId } from '@user/domain/value-objects/user-id.vo';
import { ProductId } from '@product/domain/value-objects/product-id.vo';
import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';
import { WishlistItemId } from '../value-objects/wishlist-item-id.vo';

export interface WishlistItemProps {
  userId: UserId;
  productId: ProductId;
  addedAt: Date;
}

export interface WishlistItemPersistenceProps {
  id: string;
  userId: string;
  productId: string;
  addedAt: Date;
  version: number;
}

export class WishlistItem extends BaseAggregateRoot<WishlistItemProps> {
  private constructor(
    private readonly _id: WishlistItemId,
    private readonly _props: WishlistItemProps,
  ) {
    super();
  }

  public get id(): WishlistItemId {
    return this._id;
  }

  public getOriginalState(): WishlistItemProps {
    return { ...this._props };
  }

  public static create(userId: UserId, productId: ProductId): WishlistItem {
    const id = WishlistItemId.create();
    return new WishlistItem(id, {
      userId,
      productId,
      addedAt: new Date(),
    });
  }

  public static rehydrate(props: WishlistItemPersistenceProps): WishlistItem {
    const entity = new WishlistItem(WishlistItemId.fromString(props.id), {
      userId: UserId.fromString(props.userId),
      productId: ProductId.fromString(props.productId),
      addedAt: props.addedAt,
    });
    entity.hydrateVersion(props.version);
    return entity;
  }

  public toPersistence(): WishlistItemPersistenceProps {
    return {
      id: this._id.value,
      userId: this._props.userId.value,
      productId: this._props.productId.value,
      addedAt: this._props.addedAt,
      version: this.version,
    };
  }

  public toObject(): WishlistItemPersistenceProps {
    return this.toPersistence();
  }

  get userId(): UserId {
    return this._props.userId;
  }

  get productId(): ProductId {
    return this._props.productId;
  }

  get addedAt(): Date {
    return this._props.addedAt;
  }
}


