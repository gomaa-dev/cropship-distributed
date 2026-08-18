import { Controller, Inject } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { IProductIndexRepository } from '../../../domain/contracts/product-index.repository.interface';

@Controller()
export class ProductIndexConsumer {
  constructor(
    @Inject('IProductIndexRepository') private readonly productRepo: IProductIndexRepository
  ) {}

  @EventPattern('cropship.product.created')
  async handleProductCreated(@Payload() message: any) {
    const payload = message.value || message;
    await this.productRepo.save(payload);
  }

  @EventPattern('cropship.product.updated')
  async handleProductUpdated(@Payload() message: any) {
    const payload = message.value || message;
    await this.productRepo.save(payload);
  }

  @EventPattern('cropship.product.deleted')
  async handleProductDeleted(@Payload() message: any) {
    const payload = message.value || message;
    await this.productRepo.delete(payload.id || payload.productId);
  }

  @EventPattern('cropship.category.updated')
  async handleCategoryUpdated(@Payload() message: any) {
    const payload = message.value || message;
    await this.productRepo.save(payload);
  }
}

