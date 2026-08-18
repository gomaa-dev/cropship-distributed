import { Injectable } from '@nestjs/common';

import { ProductId } from '@catalog-product/domain/value-objects/product-id.vo';
import { CreateProductRequestDto, IProductAPI, ProductDTO } from '@modules/product/shared';

import { CreateProductUseCase } from '../use-cases/create-product.usecase';
import { FindProductByIdUseCase } from '../use-cases/find-product-by-id.usecase';
import { ProductDTOMapper } from '../mappers/product-dto.mapper';

/**
 * Product API Implementation
 * Implements the public API contract for the Product module
 * This is the facade that other modules use to interact with this module
 */
@Injectable()
export class ProductAPI implements IProductAPI {
  constructor(
    private readonly createProductUseCase: CreateProductUseCase,
    private readonly findProductByIdUseCase: FindProductByIdUseCase,
  ) {}

  async findById(id: ProductId): Promise<ProductDTO> {
    const product = await this.findProductByIdUseCase.execute(id);
    return ProductDTOMapper.toProductDTO(product);
  }

  async create(data: CreateProductRequestDto): Promise<ProductDTO> {
    const product = await this.createProductUseCase.execute({
      ...data,
      images: data.images?.map((url) => ({ url, isPrimary: false })),
    });
    return ProductDTOMapper.toProductDTO(product);
  }
}


