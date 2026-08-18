import { Injectable } from '@nestjs/common';
import { CustomerNotFoundException } from 'src/modules/customer/internal/domain/exceptions/customer.exceptions';
import { ICustomerApi } from '@shared/contracts/customer/api/customer-api.interface';
import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';

import { ICartRepository } from '../../domain/contracts/cart.repository.interface';
import { ActiveCartAlreadyExistsException } from '../../domain/exceptions/cart.exceptions';
import { Cart } from '../../domain/aggregates/cart.aggregate';
import { CreateCartCommand } from '../commands/create-cart.command';

/**
 * Create Cart Use Case
 * Handles cart creation business logic
 */
@Injectable()
export class CreateCartUseCase {
  constructor(
    private readonly cartRepository: ICartRepository,
    private readonly customerApi: ICustomerApi,
  ) {}

  /**
   * Executes cart creation
   * @param command - Creation command data
   * @returns Promise<Cart> - Created cart
   */
  async execute(command: CreateCartCommand): Promise<Cart> {
    let customerIdStr = command.customerId;

    // Resolve customerId from userId if not explicitly provided
    if (!customerIdStr && command.userId) {
      const customer = await this.customerApi.findByUserId(command.userId);
      if (!customer) {
        throw new CustomerNotFoundException({ userId: command.userId });
      }
      customerIdStr = customer.customerId;
    }

    if (!customerIdStr) {
      throw new CustomerNotFoundException({ customerId: customerIdStr });
    }

    // Promote to VO
    const customerId = CustomerId.fromString(customerIdStr);

    // Ensure no active cart already exists
    const existingActiveCart = await this.cartRepository.findActiveByCustomerId(customerId);
    if (existingActiveCart) {
      throw new ActiveCartAlreadyExistsException(customerIdStr);
    }

    // Step 2: Create domain entity
    const cart = Cart.create(customerId);

    // Step 3: Persist domain entity
    await this.cartRepository.save(cart);

    // Step 4: Return created cart
    return cart;
  }
}




