import { Injectable, Logger } from '@nestjs/common';
import { ICartAPI } from '@shared/contracts/api/cart-api.interface';
import { IProductAPI } from '@shared/contracts/product';
import { ProductId } from '@catalog-product/domain/value-objects/product-id.vo';
import { OrderId } from '@order/domain/value-objects/order-id.vo';
import { DomainException } from '@shared/domain/base/domain-exception.base';
import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { OrderNotFoundException, ReorderFailedException } from '../../domain/exceptions/order.exceptions';
import { ReorderItemsCommand } from '../commands/reorder-items.command';
import { ReorderResponseDto, ReorderItemResultDto } from '../../application/dtos/responses/reorder.response.dto';

interface ValidatedItem {
  productId: string;
  quantity: number;
}

@Injectable()
export class ReorderItemsUseCase {
  private readonly logger = new Logger(ReorderItemsUseCase.name);

  constructor(
    private readonly orderRepository: IOrderRepository,
    private readonly cartApi: ICartAPI,
    private readonly productApi: IProductAPI,
  ) {}

  async execute(command: ReorderItemsCommand): Promise<ReorderResponseDto> {
    this.logger.log({ orderId: command.orderId, cartId: command.cartId }, `Re-ordering items from order ${command.orderId} to cart ${command.cartId}`);

    const orderId = OrderId.fromString(command.orderId);
    const order = await this.orderRepository.findByIdWithRelations(orderId);

    if (!order) {
      throw new OrderNotFoundException({ orderId: command.orderId });
    }

    // Security check: Ensure order belongs to customer
    if (order.customerId !== command.customerId) {
      throw new OrderNotFoundException({ orderId: command.orderId });
    }

    // Phase 1: Pre-validate ALL products before touching the cart
    const validatedItems: ValidatedItem[] = [];
    const failedValidations: { productId: string; reason: string }[] = [];

    for (const item of order.items) {
      try {
        const product = await this.productApi.findById(ProductId.fromString(item.productId));
        const normalizedQuantity = item.quantity / 1000;

        if (!product.isActive) {
          failedValidations.push({
            productId: item.productId,
            reason: `Product is no longer active`,
          });
          continue;
        }

        if (normalizedQuantity > product.stock.current) {
          failedValidations.push({
            productId: item.productId,
            reason: `Insufficient stock (requested: ${normalizedQuantity}, available: ${product.stock.current})`,
          });
          continue;
        }

        validatedItems.push({ productId: item.productId, quantity: normalizedQuantity });
      } catch (error: unknown) {
        const reason = this.extractErrorReason(error);
        this.logger.warn(
          { productId: item.productId, errorName: (error as Error).name, reason },
          `Product validation failed for ${item.productId}: ${reason}`,
        );
        failedValidations.push({ productId: item.productId, reason });
      }
    }

    // If ANY item failed validation, abort — cart remains untouched
    if (failedValidations.length > 0) {
      this.logger.error(
        { orderId: command.orderId, cartId: command.cartId, failedValidations },
        `Reorder aborted: ${failedValidations.length} item(s) failed pre-validation`,
      );
      throw new ReorderFailedException({
        orderId: command.orderId,
        cartId: command.cartId,
        failedItems: failedValidations,
      });
    }

    // Phase 2: All items validated — clear cart and add items
    try {
      await this.cartApi.clear(command.cartId);
    } catch (error: any) {
      this.logger.error(
        {
          cartId: command.cartId,
          orderId: command.orderId,
          err: error instanceof Error ? error : new Error(String(error)),
        },
        `Failed to clear cart ${command.cartId} before re-order`,
      );
      throw error;
    }

    const results: ReorderItemResultDto[] = [];

    for (const item of validatedItems) {
      await this.cartApi.addItem(command.cartId, item.productId, item.quantity);
      results.push({
        productId: item.productId,
        success: true,
      });
    }

    return {
      orderId: command.orderId,
      cartId: command.cartId,
      totalItems: order.items.length,
      addedItems: validatedItems.length,
      failedItems: 0,
      results,
    };
  }

  /**
   * Extracts a human-readable reason from an error.
   * DomainExceptions pass '' to Error.message (for i18n), so we
   * fall back to the exception name + i18nKey for logging.
   */
  private extractErrorReason(error: unknown): string {
    if (error instanceof DomainException) {
      return `${error.name} [${error.i18nKey}]`;
    }
    if (error instanceof Error) {
      return error.message || error.name;
    }
    return String(error);
  }
}




