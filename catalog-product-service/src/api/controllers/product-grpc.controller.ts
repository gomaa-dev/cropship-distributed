import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { PaginatedResult } from '@shared/common/utils/pagination/types/pagination.types';
import { ProductId } from '@shared/domain/value-object/product-id.vo';
import { ProductDTO, ProductListingDTO } from '@modules/product/shared';
import { DeleteProductCommand } from '../../application/commands/delete-product.command';
import { IProductQueryService } from '../../application/contracts/product-query.service.interface';
import { ProductDTOMapper } from '../../application/mappers/product-dto.mapper';
import { CreateProductUseCase } from '../../application/use-cases/create-product.usecase';
import { DeleteProductUseCase } from '../../application/use-cases/delete-product.usecase';
import { FindProductByIdUseCase } from '../../application/use-cases/find-product-by-id.usecase';
import { UpdateProductUseCase } from '../../application/use-cases/update-product.usecase';
import { CreateProductRequestDto } from '@shared/dtos/product/requests/create-product.request.dto';
import { ListProductsRequestDto } from '@shared/dtos/product/requests/list-products.request.dto';
import { UpdateProductRequestDto } from '@shared/dtos/product/requests/update-product.request.dto';
import { CreateProductResponseDto } from '@shared/dtos/product/responses/create-product.response.dto';

export interface ProductIdPayload {
  id: string;
  adminId?: string;
}

@Controller()
export class ProductGrpcController {
  constructor(
    private readonly createProductUseCase: CreateProductUseCase,
    private readonly findProductByIdUseCase: FindProductByIdUseCase,
    private readonly updateProductUseCase: UpdateProductUseCase,
    private readonly deleteProductUseCase: DeleteProductUseCase,
    private readonly productQueryService: IProductQueryService,
  ) {}

  @GrpcMethod('CatalogService', 'ProductCreate')
  async create(data: CreateProductRequestDto): Promise<CreateProductResponseDto> {
    const product = await this.createProductUseCase.execute({
      ...data,
      images: data.images?.map((url) => ({ url })) as any,
    } as any);

    return {
      id: product.id.toString(),
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    };
  }

  @GrpcMethod('CatalogService', 'ProductList')
  async list(data: ListProductsRequestDto): Promise<PaginatedResult<ProductListingDTO>> {
    return this.productQueryService.list(data as any);
  }

  @GrpcMethod('CatalogService', 'ProductGetMostSelling')
  async getMostSelling(data: ListProductsRequestDto): Promise<PaginatedResult<ProductListingDTO>> {
    return this.productQueryService.getMostSelling(data as any);
  }

  @GrpcMethod('CatalogService', 'ProductFindById')
  async findById(data: ProductIdPayload): Promise<ProductDTO> {
    const product = await this.findProductByIdUseCase.execute(ProductId.fromString(data.id));
    return ProductDTOMapper.toProductDTO(product);
  }

  @GrpcMethod('CatalogService', 'ProductUpdate')
  async update(data: UpdateProductRequestDto & ProductIdPayload): Promise<void> {
    await this.updateProductUseCase.execute({
      ...data,
      id: data.id,
      changedBy: data.adminId || 'system',
    } as any);
  }

  @GrpcMethod('CatalogService', 'ProductDelete')
  async delete(data: ProductIdPayload): Promise<void> {
    await this.deleteProductUseCase.execute(new DeleteProductCommand(data.id, data.adminId || 'system'));
  }
}
