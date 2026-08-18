import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';
import { AdCarouselId } from '../value-objects/ad-carousel-id.vo';

export interface AdCarouselProps {
  id: AdCarouselId;
  imageUrl: string;
  displayOrder: number;
  isActive: boolean;
  linkUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
  version: number;
}

export class AdCarousel extends BaseAggregateRoot<AdCarouselProps> {
  private constructor(private readonly _props: AdCarouselProps) {
    super();
    this.hydrateVersion(_props.version);
  }

  static create(data: {
    imageUrl: string;
    displayOrder: number;
    isActive?: boolean;
    linkUrl?: string | null;
  }): AdCarousel {
    const now = new Date();
    return new AdCarousel({
      id: AdCarouselId.create(),
      imageUrl: data.imageUrl,
      displayOrder: data.displayOrder,
      isActive: data.isActive ?? true,
      linkUrl: data.linkUrl ?? null,
      createdAt: now,
      updatedAt: now,
      version: 1,
    });
  }

  static rehydrate(props: AdCarouselProps): AdCarousel {
    return new AdCarousel(props);
  }

  get id(): AdCarouselId { return this._props.id; }
  get imageUrl(): string { return this._props.imageUrl; }
  get displayOrder(): number { return this._props.displayOrder; }
  get isActive(): boolean { return this._props.isActive; }
  get linkUrl(): string | null { return this._props.linkUrl; }
  get createdAt(): Date { return this._props.createdAt; }
  get updatedAt(): Date { return this._props.updatedAt; }

  override getOriginalState(): AdCarouselProps {
    return { ...this._props };
  }

  toObject(): AdCarouselProps {
    return { ...this._props, version: this.version };
  }
}

