import { Test, TestingModule } from '@nestjs/testing';
import { CreateOrderUseCase } from '../../../application/use-cases/create-order.usecase';
import { IOrderRepository } from '../../../domain/contracts/order-repository.interface';
import { ICartAPI } from '@modules/cart/shared/api/cart-api.interface';
import { ICustomerApi } from '@modules/customer/shared/api/customer-api.interface';
import { IPaymentApi } from '@modules/payment/shared/api/payment-api.interface';
import { QueueIdempotencyGuard } from '@shared/modules/cache/guards/queue-idempotency.guard';
import { Order } from '../../../domain/models/order.aggregate';
import { Logger } from 'nestjs-pino';
import { OrderId } from '@shared/domain/value-object/order-id.vo';
import { mock, MockProxy } from 'jest-mock-extended';
import { AddressOwnershipPolicy } from '../../../application/policies/address-ownership.policy';
import { CartOwnershipPolicy } from '../../../application/policies/cart-ownership.policy';
import { CustomerStandingPolicy } from '../../../application/policies/customer-standing.policy';
import { DeliverySlotValidityPolicy } from '../../../application/policies/delivery-slot-validity.policy';
import { ConflictResolution, DeliveryType } from '@shared/domain/enums/prisma-enums';
import { PrismaService } from '@shared/modules/database/prisma.service';

describe('CreateOrderUseCase Idempotency', () => {
  let useCase: CreateOrderUseCase;
  let orderRepository: MockProxy<IOrderRepository>;
  let cartApi: MockProxy<ICartAPI>;
  let customerApi: MockProxy<ICustomerApi>;
  let paymentApi: MockProxy<IPaymentApi>;
  let idempotencyGuard: MockProxy<QueueIdempotencyGuard>;
  let logger: MockProxy<Logger>;
  let prisma: MockProxy<PrismaService>;
  
  // Policies
  let addressOwnershipPolicy: MockProxy<AddressOwnershipPolicy>;
  let cartOwnershipPolicy: MockProxy<CartOwnershipPolicy>;
  let customerStandingPolicy: MockProxy<CustomerStandingPolicy>;
  let deliverySlotValidityPolicy: MockProxy<DeliverySlotValidityPolicy>;

  beforeEach(async () => {
    orderRepository = mock<IOrderRepository>();
    cartApi = mock<ICartAPI>();
    customerApi = mock<ICustomerApi>();
    paymentApi = mock<IPaymentApi>();
    idempotencyGuard = mock<QueueIdempotencyGuard>();
    logger = mock<Logger>();
    prisma = mock<PrismaService>();
    
    addressOwnershipPolicy = mock<AddressOwnershipPolicy>();
    cartOwnershipPolicy = mock<CartOwnershipPolicy>();
    customerStandingPolicy = mock<CustomerStandingPolicy>();
    deliverySlotValidityPolicy = mock<DeliverySlotValidityPolicy>();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateOrderUseCase,
        { provide: IOrderRepository, useValue: orderRepository },
        { provide: ICartAPI, useValue: cartApi },
        { provide: ICustomerApi, useValue: customerApi },
        { provide: IPaymentApi, useValue: paymentApi },
        { provide: QueueIdempotencyGuard, useValue: idempotencyGuard },
        { provide: Logger, useValue: logger },
        { provide: PrismaService, useValue: prisma },
        { provide: AddressOwnershipPolicy, useValue: addressOwnershipPolicy },
        { provide: CartOwnershipPolicy, useValue: cartOwnershipPolicy },
        { provide: CustomerStandingPolicy, useValue: customerStandingPolicy },
        { provide: DeliverySlotValidityPolicy, useValue: deliverySlotValidityPolicy },
      ],
    }).compile();

    useCase = module.get<CreateOrderUseCase>(CreateOrderUseCase);
    orderRepository.getNextOrderNumberForYear.mockResolvedValue('CS-2026-0001');
  });

  const defaultCommand = {
    cartId: 'cart-123',
    customerId: 'cust-456',
    userId: 'some-user-id',
    shippingAddressId: 'addr-789',
    deliveryOption: {
      slotId: 'slot-123',
      type: DeliveryType.REGULAR,
    },
    conflictResolution: ConflictResolution.SUBSTITUTE,
    idempotencyKey: 'key-123',
    notes: null,
    promoCodeId: null,
  };

  it('should return existing order if idempotency key already exists in DB', async () => {
    const orderId = '550e8400-e29b-41d4-a716-446655440000';
    const existingOrderRaw = {
      id: orderId,
      orderNumber: 'ORD-123',
      status: 'PENDING_CONFIRMATION',
      idempotencyKey: 'key-already-exists',
      customerId: 'cust-456',
      totalAmount: 10000n,
      discount: 0n,
      deliveryFee: 500n,
      tax: 1400n,
      finalAmount: 11900n,
      currency: 'EGP',
      paymentStatus: 'PENDING',
      deliveryType: DeliveryType.REGULAR,
      deliverySlotId: 'slot-123',
      deliveryAddressSnapshot: {
        street: 'Main St',
        city: 'Cairo',
        state: 'Cairo',
        country: 'Egypt',
        latitude: 0,
        longitude: 0,
      },
      orderDate: new Date(),
      updatedAt: new Date(),
      items: [],
      customer: {
        user: {
          name: 'John Doe',
        },
      },
    };
    
    orderRepository.findByIdempotencyKeyWithRelations.mockResolvedValue(existingOrderRaw as any);

    const result = await useCase.execute({
      ...defaultCommand,
      idempotencyKey: 'key-already-exists',
    });

    expect(result.orderId).toBe(orderId);
    expect(orderRepository.save).not.toHaveBeenCalled();
  });
});
