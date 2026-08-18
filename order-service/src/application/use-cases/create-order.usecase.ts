import { Injectable, Logger } from '@nestjs/common';
import { ICartAPI } from '@shared/contracts/cart/api/cart-api.interface';
import { ICustomerApi } from '@shared/contracts/customer/api/customer-api.interface';
import { IPaymentApi } from '@shared/contracts/payment/api/payment-api.interface';
import {
  ConflictResolution,
  DeliveryType,
  OrderStatus,
  PaymentStatus,
} from '../../domain/enums/prisma-enums';
import { AddressId } from '@customer/domain/value-objects/address-id.vo';
import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';
import { UserCountry } from '@shared/domain/enums';
import { Money } from '@shared/domain/value-object/money.vo';
import { QueueIdempotencyGuard } from '@shared/modules/cache/guards/queue-idempotency.guard';

import { OrderResponseDto } from '../../application/dtos/responses/order.response.dto';
import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import {
  CustomerNotFoundException,
  EmptyCartException,
  InvalidCartStatusException,
  DeliveryOptionNotFoundException,
  InactiveDeliveryOptionException,
  MinimumOrderAmountNotMetException,
} from '../../domain/exceptions/order.exceptions';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { Order } from '../../domain/aggregates/order.aggregate';
import { OrderNumber } from '../../domain/aggregates/value-objects/order-number.vo';
import { ShippingAddressSnapshot } from '../../domain/aggregates/value-objects/shipping-address-snapshot.vo';
import { CreateOrderCommand } from '../commands/create-order.command';
import { OrderDtoMapper } from '../mappers/order-dto.mapper';
import { AddressOwnershipPolicy } from '../policies/address-ownership.policy';
import { CartOwnershipPolicy } from '../policies/cart-ownership.policy';
import { CustomerStandingPolicy } from '../policies/customer-standing.policy';
import { DeliverySlotValidityPolicy } from '../policies/delivery-slot-validity.policy';

@Injectable()
export class CreateOrderUseCase {
  private readonly logger = new Logger(CreateOrderUseCase.name);

  constructor(
    private readonly orderRepository: IOrderRepository,
    private readonly cartApi: ICartAPI,
    private readonly customerApi: ICustomerApi,
    private readonly paymentApi: IPaymentApi,
    private readonly idempotencyGuard: QueueIdempotencyGuard,
    private readonly addressOwnershipPolicy: AddressOwnershipPolicy,
    private readonly cartOwnershipPolicy: CartOwnershipPolicy,
    private readonly customerStandingPolicy: CustomerStandingPolicy,
    private readonly deliverySlotValidityPolicy: DeliverySlotValidityPolicy,
    private readonly prisma: PrismaService,
  ) {}

  async execute(command: CreateOrderCommand): Promise<OrderResponseDto> {
    const customerId = CustomerId.fromString(command.customerId);

    this.logger.log(
      { cartId: command.cartId, customerId: customerId.value },
      'Executing CreateOrderUseCase',
    );

    // 1. Check idempotency in DB first
    const existingOrderRaw = await this.orderRepository.findByIdempotencyKeyWithRelations(
      command.idempotencyKey,
    );
    if (existingOrderRaw) {
      this.logger.log(
        { orderId: existingOrderRaw.id, idempotencyKey: command.idempotencyKey },
        'Order already exists, returning existing order',
      );
      return OrderDtoMapper.toResponseDto(existingOrderRaw);
    }

    try {
      // 2. Validate Policies
      await this.customerStandingPolicy.validate(customerId.value);

      const cart = await this.cartOwnershipPolicy.validate(customerId.value, command.cartId);
      if (cart.items.length === 0) {
        throw new EmptyCartException({ cartId: cart.id.toString() });
      }
      if (cart.status !== 'ACTIVE') {
        throw new InvalidCartStatusException({ status: cart.status });
      }

      const address = await this.addressOwnershipPolicy.validate(
        customerId.value,
        command.shippingAddressId,
      );

      await this.deliverySlotValidityPolicy.validate(
        command.deliveryOption.type,
        command.deliveryOption.slotId ?? undefined,
      );

      // 3. Lookup delivery option
      const deliveryOption = await this.prisma.deliveryOptionEntity.findUnique({
        where: { type: command.deliveryOption.type },
      });
      if (!deliveryOption) {
        throw new DeliveryOptionNotFoundException({ type: command.deliveryOption.type });
      }
      if (!deliveryOption.isActive) {
        throw new InactiveDeliveryOptionException({ type: command.deliveryOption.type });
      }

       // Validate minimum order amount if configured
       if (deliveryOption.minimumOrderCents !== null) {
         const subtotal = BigInt(cart.totalPriceCents);
         if (subtotal < deliveryOption.minimumOrderCents) {
           throw new MinimumOrderAmountNotMetException({
             subtotal: cart.totalPriceCents,
             minimumOrderCents: Number(deliveryOption.minimumOrderCents),
           });
         }
       }

      // 4. Create address snapshot
      const shippingAddressSnapshot = ShippingAddressSnapshot.create({
        street: address.street,
        buildingNo: address.buildingNo,
        floor: address.floor,
        landmark: address.landmark,
        notes: address.notes,
        city: address.city,
        state: address.state,
        country: address.country as UserCountry,
        recipientName: address.recipientName,
        recipientPhone: address.recipientPhone,
        postalCode: address.postalCode,
        latitude: address.latitude,
        longitude: address.longitude,
      });

      const customer = await this.customerApi.findById(customerId.value);
      if (!customer) {
        throw new CustomerNotFoundException({ customerId: command.customerId });
      }

      // 5. Create order aggregate
      const currentYear = new Date().getFullYear();
      const orderNumberString = await this.orderRepository.getNextOrderNumberForYear(currentYear);
      const orderNumber = OrderNumber.fromString(orderNumberString);

      const order = Order.create({
        orderNumber,
        customerId,
        userId: customer.userId,
        idempotencyKey: command.idempotencyKey,
        deliveryAddressId: AddressId.fromString(command.shippingAddressId),
        deliveryAddressSnapshot: shippingAddressSnapshot,
        deliverySlotId: null,
        deliveryType: command.deliveryOption.type,
        conflictResolution: command.conflictResolution,
        currency: cart.currency,
        notes: command.notes,
        promoCodeId: command.promoCodeId,
        items: cart.items.map((item) => ({
          productId: item.productId,
          productNameEn: item.productNameEn,
          productNameAr: item.productNameAr,
          unit: item.unit,
          priceUnit: item.priceUnit,
          quantity: item.quantity,
          unitPrice: Money.fromCents(BigInt(item.unitPriceCents), cart.currency),
          originalUnitPrice: item.originalUnitPriceCents
            ? Money.fromCents(BigInt(item.originalUnitPriceCents), cart.currency)
            : null,
        })),
        tax: Money.fromCents(BigInt(cart.totalPriceCents), cart.currency).percentage(14),
        deliveryFee: Money.fromCents(deliveryOption.feeCents, cart.currency),
        discount: Money.zero(cart.currency),
        paymentMethod: command.paymentMethod,
        depositPercentage: command.depositPercentage,
      });

      // 6. Persist with outbox
      await this.orderRepository.save(order);

      // 7. Mark cart as converted
      await this.cartApi.markAsConverted(command.cartId, order.id.toString());

      // 8. Mark idempotency as complete
      await this.idempotencyGuard.complete(command.idempotencyKey, 'idempotency:order:');

      // 9. Fetch with relations for the rich response
      const orderWithRelations = await this.orderRepository.findByIdWithRelations(order.id);
      if (!orderWithRelations) {
        throw new Error('Order not found after save');
      }

      return OrderDtoMapper.toResponseDto(orderWithRelations);
    } catch (error) {
      await this.idempotencyGuard.fail(command.idempotencyKey, 'idempotency:order:');
      throw error;
    }
  }
}





