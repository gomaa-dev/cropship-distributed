import { Controller, Inject } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { CreateProductUseCase, UpdateProductUseCase, DeleteProductUseCase, FindProductByIdUseCase } from '../../application/use-cases/product.use-cases';
import { SetProductDiscountUseCase, RemoveProductDiscountUseCase } from '../../application/use-cases/discount.use-cases';
import { ReserveStockUseCase, ReleaseStockUseCase } from '../../application/use-cases/stock.use-cases';
import { CreateCategoryUseCase, UpdateCategoryUseCase, DeleteCategoryUseCase } from '../../application/use-cases/category.use-cases';
import { CategoryQueryService } from '../../application/queries/category-query.service';
import { IProductRepository } from '../../domain/contracts/product.repository.interface';
import { PrismaService } from '../../shared/prisma/prisma.service';

@Controller()
export class ProductGrpcController {
  constructor(
    @Inject('PRODUCT_REPOSITORY') private readonly productRepo: IProductRepository,
    private readonly prisma: PrismaService,
    private readonly createProductUseCase: CreateProductUseCase,
    private readonly updateProductUseCase: UpdateProductUseCase,
    private readonly deleteProductUseCase: DeleteProductUseCase,
    private readonly findProductByIdUseCase: FindProductByIdUseCase,
    private readonly setProductDiscountUseCase: SetProductDiscountUseCase,
    private readonly removeProductDiscountUseCase: RemoveProductDiscountUseCase,
    private readonly reserveStockUseCase: ReserveStockUseCase,
    private readonly releaseStockUseCase: ReleaseStockUseCase,
    private readonly createCategoryUseCase: CreateCategoryUseCase,
    private readonly updateCategoryUseCase: UpdateCategoryUseCase,
    private readonly deleteCategoryUseCase: DeleteCategoryUseCase,
    private readonly categoryQueryService: CategoryQueryService,
  ) {}

  @GrpcMethod('ProductService', 'CreateProduct')
  async createProduct(data: any) {
    const price = Number(data.price_cents || 0);
    const product = await this.createProductUseCase.execute(
      data.title,
      data.description || '',
      data.sku,
      price,
      data.category_id,
      [],
      data.tags || []
    );
    return this.mapProductToResponse(product);
  }

  @GrpcMethod('ProductService', 'FindProductById')
  async findProductById(data: any) {
    const product = await this.findProductByIdUseCase.execute(data.product_id);
    return this.mapProductToResponse(product);
  }

  @GrpcMethod('ProductService', 'UpdateProduct')
  async updateProduct(data: any) {
    const price = Number(data.price_cents || 0);
    const product = await this.updateProductUseCase.execute(
      data.product_id,
      data.title,
      data.description || '',
      price,
      data.category_id,
      [],
      data.tags || []
    );
    return this.mapProductToResponse(product);
  }

  @GrpcMethod('ProductService', 'DeleteProduct')
  async deleteProduct(data: any) {
    await this.deleteProductUseCase.execute(data.product_id);
    return {};
  }

  @GrpcMethod('ProductService', 'SetProductDiscount')
  async setProductDiscount(data: any) {
    const discountCents = Number(data.discount_cents || 0);
    const startsAt = new Date();
    const endsAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days default
    const product = await this.setProductDiscountUseCase.execute(data.product_id, 'FIXED_AMOUNT', discountCents, startsAt, endsAt);
    return this.mapProductToResponse(product);
  }

  @GrpcMethod('ProductService', 'RemoveProductDiscount')
  async removeProductDiscount(data: any) {
    const product = await this.removeProductDiscountUseCase.execute(data.product_id);
    return this.mapProductToResponse(product);
  }

  @GrpcMethod('ProductService', 'ReserveStock')
  async reserveStock(data: any) {
    await this.reserveStockUseCase.execute(data.product_id, data.quantity, data.reference_id, 'SYSTEM');
    const product = await this.productRepo.findById(data.product_id);
    return {
      success: true,
      product_id: data.product_id,
      remaining_stock: product ? product.getOriginalState().stockQuantity : 0,
    };
  }

  @GrpcMethod('ProductService', 'ReleaseStock')
  async releaseStock(data: any) {
    await this.releaseStockUseCase.execute(data.product_id, data.quantity, data.reference_id, 'SYSTEM');
    const product = await this.productRepo.findById(data.product_id);
    return {
      success: true,
      product_id: data.product_id,
      remaining_stock: product ? product.getOriginalState().stockQuantity : 0,
    };
  }

  @GrpcMethod('ProductService', 'CreateCategory')
  async createCategory(data: any) {
    const category = await this.createCategoryUseCase.execute(data.name, data.description || '', data.parent_id || undefined);
    return this.mapCategoryToResponse(category);
  }

  @GrpcMethod('ProductService', 'UpdateCategory')
  async updateCategory(data: any) {
    const category = await this.updateCategoryUseCase.execute(data.category_id, data.name, data.description || '', data.parent_id || undefined);
    return this.mapCategoryToResponse(category);
  }

  @GrpcMethod('ProductService', 'DeleteCategory')
  async deleteCategory(data: any) {
    await this.deleteCategoryUseCase.execute(data.category_id);
    return {};
  }

  @GrpcMethod('ProductService', 'ListCategories')
  async listCategories() {
    const categories = await this.categoryQueryService.findAll();
    return {
      categories: categories.map(c => ({
        id: c.id,
        name: c.nameEn || c.nameAr || '',
        slug: c.slug,
        description: c.descriptionEn || c.descriptionAr || '',
        parent_id: c.parentId || '',
      })),
    };
  }

  @GrpcMethod('ProductService', 'AddReview')
  async addReview(data: any) {
    const product = await this.productRepo.findById(data.product_id);
    if (!product) throw new Error('Product not found');
    product.addReview(data.customer_id, data.rating, data.comment || '', []);
    await this.productRepo.save(product);
    
    // Find the created review
    const review = product.getOriginalState().reviews.find(r => r.customerId === data.customer_id);
    return {
      id: review ? String(review.id) : '',
      product_id: data.product_id,
      customer_id: data.customer_id,
      rating: data.rating,
      comment: data.comment || '',
      is_verified: true,
    };
  }

  @GrpcMethod('ProductService', 'UpdateReview')
  async updateReview(data: any) {
    const reviewRecord = await this.prisma.productReview.findUnique({
      where: { id: Number(data.review_id) },
    });
    if (!reviewRecord) throw new Error('Review not found');

    const product = await this.productRepo.findById(reviewRecord.productId);
    if (!product) throw new Error('Product not found');

    product.removeReview(reviewRecord.customerId);
    product.addReview(reviewRecord.customerId, data.rating, data.comment || '', []);
    await this.productRepo.save(product);

    return {
      id: data.review_id,
      product_id: reviewRecord.productId,
      customer_id: reviewRecord.customerId,
      rating: data.rating,
      comment: data.comment || '',
      is_verified: true,
    };
  }

  @GrpcMethod('ProductService', 'RemoveReview')
  async removeReview(data: any) {
    const reviewRecord = await this.prisma.productReview.findUnique({
      where: { id: Number(data.review_id) },
    });
    if (!reviewRecord) throw new Error('Review not found');

    const product = await this.productRepo.findById(reviewRecord.productId);
    if (!product) throw new Error('Product not found');

    product.removeReview(reviewRecord.customerId);
    await this.productRepo.save(product);
    return {};
  }

  private mapProductToResponse(product: Product) {
    const state = product.getOriginalState();
    return {
      id: product.id,
      title: state.name,
      description: state.description,
      sku: state.sku.value,
      price_cents: state.price,
      currency: 'EGP',
      stock_quantity: state.stockQuantity,
      supplier_id: 'supplier-1',
      category_id: state.categoryId,
      is_active: state.isActive,
    };
  }

  private mapCategoryToResponse(category: any) {
    const state = category.getOriginalState();
    return {
      id: category.id,
      name: state.name,
      slug: state.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
      description: state.description,
      parent_id: state.parentId || '',
    };
  }
}

