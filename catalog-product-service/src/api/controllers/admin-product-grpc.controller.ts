import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { ProductDTO, ProductListingDTO } from '@modules/product/shared';
import { PaginatedResult } from '@shared/common/utils/pagination/types/pagination.types';
import { ProductId } from '@shared/domain/value-object/product-id.vo';
import { IProductQueryService } from '../../application/contracts/product-query.service.interface';
import { ProductDTOMapper } from '../../application/mappers/product-dto.mapper';
import { FindProductByIdUseCase } from '../../application/use-cases/find-product-by-id.usecase';
import { RemoveProductDiscountUseCase } from '../../application/use-cases/remove-product-discount.usecase';
import { SetProductDiscountUseCase } from '../../application/use-cases/set-product-discount.usecase';
import { ListProductsRequestDto } from '@shared/dtos/product/requests/list-products.request.dto';
import { SetProductDiscountRequestDto } from '@shared/dtos/product/requests/set-product-discount.request.dto';

export interface AdminProductDiscountPayload {
  productId: string;
  adminId?: string;
}

@Controller()
export class AdminProductGrpcController {
  constructor(
    private readonly setProductDiscountUseCase: SetProductDiscountUseCase,
    private readonly removeProductDiscountUseCase: RemoveProductDiscountUseCase,
    private readonly findProductByIdUseCase: FindProductByIdUseCase,
    private readonly productQueryService: IProductQueryService,
  ) {}

  @GrpcMethod('CatalogService', 'AdminProductList')
  async list(data: ListProductsRequestDto): Promise<PaginatedResult<ProductListingDTO>> {
    return this.productQueryService.list(data as any);
  }

  @GrpcMethod('CatalogService', 'AdminProductFindById')
  async findById(data: { id: string }): Promise<ProductDTO> {
    const product = await this.findProductByIdUseCase.execute(ProductId.fromString(data.id));
    return ProductDTOMapper.toProductDTO(product);
  }

  @GrpcMethod('CatalogService', 'AdminProductSetDiscount')
  async setDiscount(data: SetProductDiscountRequestDto & AdminProductDiscountPayload): Promise<void> {
    await this.setProductDiscountUseCase.execute({
      productId: data.productId,
      adminId: data.adminId || 'system',
      discountType: data.type,
      discountValue: data.value,
      startsAt: data.startDate,
      endsAt: data.endDate,
    });
  }

  @GrpcMethod('CatalogService', 'AdminProductRemoveDiscount')
  async removeDiscount(data: AdminProductDiscountPayload): Promise<void> {
    await this.removeProductDiscountUseCase.execute({
      productId: data.productId,
      adminId: data.adminId || 'system',
    });
  }
}
