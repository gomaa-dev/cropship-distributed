export interface CreateCategoryCommand {
  readonly nameEn: string;
  readonly nameAr: string;
  readonly slug?: string;
  readonly descriptionEn?: string;
  readonly descriptionAr?: string;
  readonly imageUrl?: string;
  readonly parentId?: string;
  readonly isActive?: boolean;
  readonly sortOrder?: number;
}
