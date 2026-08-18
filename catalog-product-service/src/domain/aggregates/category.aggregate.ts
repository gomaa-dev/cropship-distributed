import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';
import { CategoryId } from '@catalog-product/domain/value-objects/category-id.vo';
import { Slug } from '@catalog-product/domain/value-objects/slug.vo';

import { CategoryProps, CreateCategoryCommand } from './category.props';

export class Category extends BaseAggregateRoot<CategoryProps> {
  private _props: CategoryProps;

  private constructor(props: CategoryProps) {
    super();
    this._props = props;
    this.hydrateVersion(props.version);
  }

  public get id(): CategoryId {
    return this._props.id;
  }

  public get nameEn(): string {
    return this._props.nameEn;
  }

  public get nameAr(): string {
    return this._props.nameAr;
  }

  public get slug(): Slug {
    return this._props.slug;
  }

  public get descriptionEn(): string | null {
    return this._props.descriptionEn;
  }

  public get descriptionAr(): string | null {
    return this._props.descriptionAr;
  }

  public get imageUrl(): string | null {
    return this._props.imageUrl;
  }

  public get parentId(): CategoryId | null {
    return this._props.parentId;
  }

  public get isActive(): boolean {
    return this._props.isActive;
  }

  public get sortOrder(): number {
    return this._props.sortOrder;
  }

  public get createdAt(): Date {
    return this._props.createdAt;
  }

  public get updatedAt(): Date {
    return this._props.updatedAt;
  }

  public static create(command: CreateCategoryCommand): Category {
    const id = CategoryId.create();
    const slug = command.slug ? Slug.create(command.slug) : Slug.fromName(command.nameEn);

    const category = new Category({
      id,
      nameEn: command.nameEn.trim(),
      nameAr: command.nameAr.trim(),
      slug,
      descriptionEn: command.descriptionEn?.trim() ?? null,
      descriptionAr: command.descriptionAr?.trim() ?? null,
      imageUrl: command.imageUrl ?? null,
      parentId: command.parentId ? CategoryId.fromString(command.parentId) : null,
      isActive: command.isActive ?? true,
      sortOrder: command.sortOrder ?? 0,
      version: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    category.validateInvariants();
    return category;
  }

  public static rehydrate(props: CategoryProps): Category {
    return new Category(props);
  }

  public update(
    props: Partial<Omit<CategoryProps, 'id' | 'createdAt' | 'updatedAt' | 'version'>>,
  ): void {
    if (props.nameEn !== undefined) {
      this._props.nameEn = props.nameEn.trim();
      if (!props.slug) {
        this._props.slug = Slug.fromName(this._props.nameEn);
      }
    }

    if (props.nameAr !== undefined) {
      this._props.nameAr = props.nameAr.trim();
    }

    if (props.slug !== undefined) {
      this._props.slug = props.slug;
    }

    if (props.descriptionEn !== undefined) {
      this._props.descriptionEn = props.descriptionEn;
    }

    if (props.descriptionAr !== undefined) {
      this._props.descriptionAr = props.descriptionAr;
    }

    if (props.imageUrl !== undefined) {
      this._props.imageUrl = props.imageUrl;
    }

    if (props.parentId !== undefined) {
      this._props.parentId = props.parentId;
    }

    if (props.isActive !== undefined) {
      this._props.isActive = props.isActive;
    }

    if (props.sortOrder !== undefined) {
      this._props.sortOrder = props.sortOrder;
    }

    this._props.updatedAt = new Date();
    this.validateInvariants();
  }

  public activate(): void {
    this._props.isActive = true;
    this._props.updatedAt = new Date();
    this.validateInvariants();
  }

  public deactivate(): void {
    this._props.isActive = false;
    this._props.updatedAt = new Date();
    this.validateInvariants();
  }

  public toObject(): CategoryProps {
    return {
      ...this._props,
      id: this._props.id,
      slug: this._props.slug,
      parentId: this._props.parentId,
    };
  }

  public getOriginalState(): CategoryProps {
    return this.toObject();
  }

  private validateInvariants(): void {
    if (!this._props.nameEn || this._props.nameEn.length < 2) {
      throw new Error('Category name (English) must be at least 2 characters long');
    }

    if (!this._props.nameAr || this._props.nameAr.length < 2) {
      throw new Error('Category name (Arabic) must be at least 2 characters long');
    }

    if (this._props.parentId && this._props.parentId.equals(this._props.id)) {
      throw new Error('Category cannot be its own parent');
    }
  }
}

