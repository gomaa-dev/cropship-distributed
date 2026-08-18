import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';
import {
    ConflictResolution,
    DeliveryStatus,
    DeliveryType,
    OrderStatus,
    PaymentMethod,
    PaymentStatus,
    RefundReasonCategory
} from '../enums/prisma-enums';
import { AddressId } from '@customer/domain/value-objects/address-id.vo';
import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';
import { DriverId } from '@logistics/domain/value-objects/driver-id.vo';
import { Money } from '@shared/domain/value-object/money.vo';
import { OrderId } from '@order/domain/value-objects/order-id.vo';
import { ProductId } from '@catalog-product/domain/value-objects/product-id.vo';
import {
    DeliveryPaymentForfeitedEvent, DepositPaidEvent,

    OrderCancelledEvent,

    OrderConfirmedEvent,
    OrderConfirmedByAdminEvent,
    OrderCreatedEvent,
    OrderDeliveredEvent,
    OrderPaidEvent,
    // [PAYMOB_DISABLED]
    // OrderPaymentLinkGeneratedEvent,
    // OrderPaymentLinkExpiredEvent,
    OrderProcessingEvent,
    OrderShippedEvent,
    // PaymentWindowExpiredEvent,
    RefundInitiatedEvent,
    RefundRequestedEvent,
    DriverReleaseCargoNotificationEvent,
    DriverReturnCargoNotificationEvent
} from '../events';
import {
    CompletedOrderDeletionException,

    EmptyOrderException,

    InvalidOrderAmountException,
    InvalidOrderStateException
} from '../exceptions/order.exceptions';
import {
    RefundExceedsBalanceException,
    RefundRequestNotCompletedOrderException,
    RefundWindowExpiredException
} from '../exceptions/refund-request.exceptions';
import { OrderItem, OrderItemPersistenceProps } from './entities/order-item.entity';
import {
    OrderStatusHistory,
    OrderStatusHistoryPersistenceProps
} from './entities/order-status-history.entity';
import { OrderNumber } from './value-objects/order-number.vo';
import { ShippingAddressSnapshot } from './value-objects/shipping-address-snapshot.vo';




export interface OrderProps {
  id: OrderId;
  orderNumber: OrderNumber;
  idempotencyKey: string;
  customerId: CustomerId;
  userId: string;
  driverId: DriverId | null;
  deliveryAddressId: AddressId | null;
  deliveryAddressSnapshot: ShippingAddressSnapshot;
  promoCodeId: string | null;
  orderDate: Date;
  updatedAt: Date;
  status: OrderStatus;
  deliveryStatus: DeliveryStatus;
  deliveryType: DeliveryType;
  paymentStatus: PaymentStatus;

  // Payment terms — set by admin at confirmation
  paymentMethod: PaymentMethod | null;
  depositPercentage: number | null; // only when SPLIT_PAYMENT

  // Financials
  totalAmount: Money;
  paidAmount: Money;
  discount: Money;
  deliveryFee: Money;
  tax: Money;
  finalAmount: Money;
  refundedAmount: Money;
  currency: string;

  // Delivery
  driverPhone: string; // filled when order goes OUT_FOR_DELIVERY
  estimatedDelivery: Date | null;
  actualDelivery: Date | null;
  deliverySlotId: string | null;
  conflictResolution: ConflictResolution;

  // Misc
  notes: string | null;
  cancellationReason: string | null;
  deletedAt: Date | null;
  deletedBy: string | null;
  items: OrderItem[];
  statusHistory: OrderStatusHistory[];
  version: number;
  paymentDeadline: Date | null;
}

export interface OrderPersistenceProps {
  id: string;
  orderNumber: string;
  version: number;
  idempotencyKey: string;
  customerId: string;
  userId: string;
  driverId: string | null;
  deliveryAddressId: string | null;
  deliveryAddressSnapshot: any;
  promoCodeId: string | null;
  orderDate: Date;
  updatedAt: Date;

  // Status
  status: OrderStatus;
  deliveryStatus: DeliveryStatus;
  deliveryType: DeliveryType;
  paymentStatus: PaymentStatus;

  // Payment terms
  paymentMethod: PaymentMethod | null;
  depositPercentage: number | null;
  paymentDeadline: Date | null;

  // Financials
  totalAmount: bigint;
  paidAmount: bigint;
  discount: bigint;
  deliveryFee: bigint;
  tax: bigint;
  finalAmount: bigint;
  refundedAmount: bigint;
  currency: string;

  // Delivery
  driverPhone: string;
  estimatedDelivery: Date | null;
  actualDelivery: Date | null;
  deliverySlotId: string | null;
  conflictResolution: ConflictResolution;

  // Misc
  notes: string | null;
  cancellationReason: string | null;
  deletedAt: Date | null;
  deletedBy: string | null;

  // Relations
  items: OrderItemPersistenceProps[];
  statusHistory: OrderStatusHistoryPersistenceProps[];
}

export interface CreateOrderCommandInternal {
  orderNumber: OrderNumber;
  customerId: CustomerId;
  userId: string;
  idempotencyKey: string;
  deliveryAddressId: AddressId | null;
  deliveryAddressSnapshot: ShippingAddressSnapshot;
  deliverySlotId: string | null;
  deliveryType: DeliveryType;
  conflictResolution: ConflictResolution;
  items: Array<{
    productId: string;
    productNameEn: string;
    productNameAr: string;
    unit: string;
    priceUnit: number;
    quantity: number;
    unitPrice: Money;
    originalUnitPrice: Money | null;
  }>;
  tax: Money;
  deliveryFee: Money;
  discount: Money;
  promoCodeId: string | null;
  currency: string;
  notes: string | null;
  paymentMethod?: PaymentMethod | null;
  depositPercentage?: number | null;
}

export class Order extends BaseAggregateRoot<OrderProps> {
  private constructor(private readonly _props: OrderProps) {
    super();
    this.hydrateVersion(_props.version);
    this.validateInvariants();
  }

  static create(command: CreateOrderCommandInternal): Order {
    const id = OrderId.create();
    const orderNumber = command.orderNumber;
    const orderDate = new Date();

    const normalizedNotes = command.notes?.trim() ?? null;

    const items = command.items.map((item) =>
      OrderItem.create({
        orderId: id.toString(),
        productId: ProductId.fromString(item.productId),
        productNameEn: item.productNameEn.trim(),
        productNameAr: item.productNameAr.trim(),
        unit: item.unit.trim(),
        priceUnit: item.priceUnit,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        originalUnitPrice: item.originalUnitPrice,
      }),
    );

    const totalAmount = items.reduce(
      (acc, item) => acc.add(item.subtotal),
      Money.zero(command.currency),
    );
    const finalAmount = totalAmount
      .add(command.tax)
      .add(command.deliveryFee)
      .subtract(command.discount);

    const order = new Order({
      id,
      orderNumber,
      idempotencyKey: command.idempotencyKey,
      customerId: command.customerId,
      userId: command.userId,
      driverId: null,
      deliveryAddressId: command.deliveryAddressId,
      deliveryAddressSnapshot: command.deliveryAddressSnapshot,
      promoCodeId: command.promoCodeId,
      orderDate: new Date(orderDate),
      updatedAt: new Date(orderDate),
      status: OrderStatus.PENDING_CONFIRMATION,
      deliveryStatus: DeliveryStatus.PROCESSING,
      deliveryType: command.deliveryType,
      paymentStatus: PaymentStatus.PENDING,
      paymentMethod: command.paymentMethod ?? null,
      depositPercentage: command.depositPercentage ?? null,
      paymentDeadline: null,
      totalAmount,
      paidAmount: Money.zero(command.currency),
      discount: command.discount,
      deliveryFee: command.deliveryFee,
      tax: command.tax,
      finalAmount,
      currency: command.currency,
      refundedAmount: Money.zero(finalAmount.currency),
      driverPhone: '',
      estimatedDelivery: null,
      actualDelivery: null,
      deliverySlotId: command.deliverySlotId,
      conflictResolution: command.conflictResolution,
      notes: normalizedNotes,
      cancellationReason: null,
      deletedAt: null,
      deletedBy: null,
      items,
      statusHistory: [],
      version: 1,
    });

    const aggregateId = order.id.toString();

    order.addStatusHistory(OrderStatus.PENDING_CONFIRMATION, 'Order created, pending admin confirmation');
    order.addEvent(
      new OrderCreatedEvent(aggregateId, {
        orderNumber: orderNumber.toString(),
        customerId: command.customerId.toString(),
        userId: command.userId,
        totalAmount: Number(totalAmount.cents),
        finalAmount: Number(finalAmount.cents),
        items: items.map((i) => ({
          productId: i.productId.toString(),
          productName: i.productNameEn, 
          quantity: i.quantity,
          unitPrice: Number(i.unitPrice.cents),
        })),
      }),
    );

    return order;
  }

  static rehydrate(props: OrderProps): Order {
    return new Order(props);
  }

  private validateInvariants(): void {
    if (this._props.items.length === 0) throw new EmptyOrderException({ min: 1 });
    if (this._props.finalAmount.cents < 0n)
      throw new InvalidOrderAmountException({ amount: this._props.finalAmount.toString() });
  }

  get depositAmount(): Money | null {
    if (!this._props.depositPercentage) return null;
    return this._props.finalAmount.multiply(this._props.depositPercentage).divide(100);
  }

  confirmByAdmin(
    actorId: string, 
    paymentMethod: PaymentMethod, 
    depositPercentage?: number
  ): void {
    this.ensureStatus(OrderStatus.PENDING_CONFIRMATION);
    
    this._props.status = OrderStatus.PENDING_PAYMENT;
    this._props.paymentMethod = paymentMethod;
    this._props.depositPercentage = paymentMethod === PaymentMethod.SPLIT_PAYMENT 
      ? (depositPercentage ?? 30) 
      : null;
    this._props.updatedAt = new Date();
    
    const aggregateId = this.id.toString();
    const historyNote = paymentMethod === PaymentMethod.SPLIT_PAYMENT
      ? `Order confirmed by admin (Split Payment: ${this._props.depositPercentage}% deposit)`
      : 'Order confirmed by admin (Full Payment)';

    this.addStatusHistory(OrderStatus.PENDING_PAYMENT, historyNote, actorId);
    
    this._props.paymentDeadline = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24h

    this.addEvent(
      new OrderConfirmedByAdminEvent(aggregateId, {
        orderNumber: this._props.orderNumber.toString(),
        userId: this._props.userId,
        adminId: actorId,
        paymentDeadline: this._props.paymentDeadline,
        paymentUrl: '', // Paymob disabled
      })
    );
  }

  applyPayment(amount: Money, actorId?: string): void {
    this._props.paidAmount = this._props.paidAmount.add(amount);
    this._props.updatedAt = new Date();

    const aggregateId = this.id.toString();
    const orderNumber = this._props.orderNumber.toString();

    if (this._props.paidAmount.isGreaterThanOrEqual(this._props.finalAmount)) {
      this._props.paymentStatus = PaymentStatus.FULL_PAYMENT_CONFIRMED;
      
      this.addEvent(
        new OrderPaidEvent(aggregateId, {
          orderNumber,
          userId: this._props.userId,
          amount: Number(amount.cents),
          paymentMethod: this._props.paymentMethod!,
        }),
      );
    } else {
      this._props.paymentStatus = PaymentStatus.DEPOSIT_CONFIRMED;
      
      this.addEvent(new DepositPaidEvent(aggregateId, {
        orderNumber,
        userId: this._props.userId,
        amount: Number(amount.cents),
      }));
    }
  }

  updatePaymentStatus(status: PaymentStatus): boolean {
    if (
      this._props.paymentStatus === PaymentStatus.FULL_PAYMENT_CONFIRMED ||
      this._props.paymentStatus === PaymentStatus.REFUNDED
    ) {
      return false;
    }
    this._props.paymentStatus = status;
    
    // Automatically transition main order status to PENDING_PAYMENT / PARTIALLY_PAID if payment is requested or rejected
    if (
      status === PaymentStatus.PENDING || 
      status === PaymentStatus.DEPOSIT_REJECTED
    ) {
      if (
        this._props.status !== OrderStatus.CANCELLED &&
        this._props.status !== OrderStatus.PENDING_PAYMENT
      ) {
        this._props.status = OrderStatus.PENDING_PAYMENT;
        this.addStatusHistory(
          OrderStatus.PENDING_PAYMENT,
          `Order status moved to PENDING_PAYMENT due to manual payment request/rejection`,
          'SYSTEM',
        );
      }
    } else if (
      status === PaymentStatus.REMAINING_REQUESTED ||
      status === PaymentStatus.REMAINING_REJECTED
    ) {
      if (
        this._props.status !== OrderStatus.CANCELLED &&
        this._props.status !== OrderStatus.PARTIALLY_PAID
      ) {
        this._props.status = OrderStatus.PARTIALLY_PAID;
        this.addStatusHistory(
          OrderStatus.PARTIALLY_PAID,
          `Order status moved to PARTIALLY_PAID due to manual remaining payment request/rejection`,
          'SYSTEM',
        );
      }
    }

    this._props.updatedAt = new Date();
    this.addStatusHistory(this._props.status, `Payment status updated to ${status}`, 'SYSTEM');
    return true;
  }

  forfeitDeposit(actorId: string, driverUserId?: string): void {
    this.ensureStatus(OrderStatus.SHIPPED, OrderStatus.PARTIALLY_PAID);
    
    this._props.status = OrderStatus.COMPLETED_DEPOSIT_FORFEITED;
    this._props.updatedAt = new Date();

    const aggregateId = this.id.toString();
    this.addStatusHistory(OrderStatus.COMPLETED_DEPOSIT_FORFEITED, 'COD delivery refused, deposit forfeited', actorId);

    if (this._props.driverId) {
      this.addEvent(
        new DriverReturnCargoNotificationEvent(aggregateId, {
          orderId: aggregateId,
          orderNumber: this._props.orderNumber.toString(),
          driverId: this._props.driverId.toString(),
          driverPhone: this._props.driverPhone || '',
          targetId: driverUserId || this._props.driverId.toString(),
        }),
      );
    }

    this.addEvent(
      new DeliveryPaymentForfeitedEvent(aggregateId, {
        orderNumber: this._props.orderNumber.toString(),
        userId: this._props.userId,
        forfeitedAmount: Number(this._props.paidAmount.cents),
      }),
    );
  }

  initiateRefund(amount: Money, timeframe: string, actorId: string): void {
    this.ensureStatus(OrderStatus.PENDING_CONFIRMATION, OrderStatus.PENDING_PAYMENT, OrderStatus.PROCESSING);
    
    this._props.status = OrderStatus.CANCELLED;
    this._props.updatedAt = new Date();
    
    this.addStatusHistory(OrderStatus.CANCELLED, `Refund initiated: ${amount.toString()}. Expected timeframe: ${timeframe}`, actorId);
    this.addEvent(new RefundInitiatedEvent(this.id.toString(), {
      orderNumber: this._props.orderNumber.toString(),
      userId: this._props.userId,
      amount: Number(amount.cents),
      expectedTimeframe: timeframe
    }));
  }

  private moveToProcessing(actorId?: string): void {
    this.ensureStatus(OrderStatus.PENDING_PAYMENT);
    
    const isFirstTimeProcessing = this._props.status !== OrderStatus.PROCESSING;
    this._props.status = OrderStatus.PROCESSING;
    this._props.deliveryStatus = DeliveryStatus.AVAILABLE;
    this._props.updatedAt = new Date();
    
    this.addStatusHistory(OrderStatus.PROCESSING, 'Order moved to processing', actorId);
    
    if (isFirstTimeProcessing) {
      const aggregateId = this.id.toString();
      this.addEvent(
        new OrderConfirmedEvent(aggregateId, {
          orderNumber: this._props.orderNumber.toString(),
          userId: this._props.userId,
          deliveryAddressSnapshot: this._props.deliveryAddressSnapshot.toJson(),
        }),
      );
    }

    this.addEvent(new OrderProcessingEvent(this.id.toString(), {
      orderNumber: this._props.orderNumber.toString(),
      userId: this._props.userId,
    }));
  }

  process(actorId?: string): void {
    this.ensureStatus(OrderStatus.PENDING_PAYMENT);
    this.moveToProcessing(actorId);
  }

  cancel(reason: string, actorId?: string): void {
    this.ensureStatus(OrderStatus.PENDING_CONFIRMATION, OrderStatus.PENDING_PAYMENT, OrderStatus.PROCESSING);

    this._props.status = OrderStatus.CANCELLED;
    this._props.cancellationReason = reason.trim();
    this._props.updatedAt = new Date();

    const aggregateId = this.id.toString();
    this.addStatusHistory(
      OrderStatus.CANCELLED,
      `Cancelled: ${this._props.cancellationReason}`,
      actorId,
    );
    this.addEvent(
      new OrderCancelledEvent(aggregateId, {
        orderNumber: this._props.orderNumber.toString(),
        userId: this._props.userId,
        reason: this._props.cancellationReason,
        promoCodeId: this._props.promoCodeId,
      }),
    );
  }

  ship(driverId: DriverId, driverPhone?: string, estimatedDelivery?: Date, actorId?: string): void {
    this.ensureStatus(OrderStatus.PROCESSING);

    this._props.status = OrderStatus.SHIPPED;
    this._props.driverId = driverId;
    this._props.driverPhone = driverPhone?.trim() ?? '';
    this._props.deliveryStatus = DeliveryStatus.IN_TRANSIT;
    this._props.estimatedDelivery = estimatedDelivery ?? null;
    this._props.updatedAt = new Date();

    const aggregateId = this.id.toString();
    this.addStatusHistory(
      OrderStatus.SHIPPED,
      `Order shipped with driver ${driverId.toString()}${driverPhone ? ` (${driverPhone})` : ''}`,
      actorId,
    );
    this.addEvent(
      new OrderShippedEvent(aggregateId, {
        orderNumber: this._props.orderNumber.toString(),
        targetId: this._props.userId,
        driverId: driverId.toString(),
        estimatedDelivery,
      }),
    );
  }

  revertToPaid(actorId?: string): void {
    this.ensureStatus(OrderStatus.SHIPPED, OrderStatus.PARTIALLY_PAID);
    this._props.status = OrderStatus.PROCESSING;
    this._props.driverId = null;
    this._props.driverPhone = '';
    this._props.deliveryStatus = DeliveryStatus.PENDING;
    this._props.updatedAt = new Date();

    this.addStatusHistory(
      OrderStatus.PROCESSING,
      'Shipping cancelled, order reverted to processing',
      actorId,
    );
    this.validateInvariants();
  }

  deliver(actorId?: string, driverUserId?: string): void {
    this.ensureStatus(OrderStatus.SHIPPED, OrderStatus.PARTIALLY_PAID);
    this._props.status = OrderStatus.COMPLETED;
    this._props.deliveryStatus = DeliveryStatus.DELIVERED;
    this._props.actualDelivery = new Date();
    this._props.updatedAt = new Date();

    const aggregateId = this.id.toString();
    this.addStatusHistory(OrderStatus.COMPLETED, 'Order delivered', actorId);
    this.addEvent(
      new OrderDeliveredEvent(aggregateId, {
        orderNumber: this._props.orderNumber.toString(),
        userId: this._props.userId,
      }),
    );

    if (this._props.paymentMethod === PaymentMethod.SPLIT_PAYMENT && this._props.driverId) {
      this.addEvent(
        new DriverReleaseCargoNotificationEvent(aggregateId, {
          orderId: aggregateId,
          orderNumber: this._props.orderNumber.toString(),
          driverId: this._props.driverId.toString(),
          driverPhone: this._props.driverPhone || '',
          targetId: driverUserId || this._props.driverId.toString(),
        }),
      );
    }
  }

  recordPaymentSuccess(amount?: Money, actorId?: string): void {
    if (this._props.paymentStatus === PaymentStatus.FULL_PAYMENT_CONFIRMED) return;

    const paymentAmount = amount || this._props.finalAmount;
    this.applyPayment(paymentAmount, actorId);
  }

  calculateDepositAmount(): Money | null {
    if (this._props.paymentMethod !== PaymentMethod.SPLIT_PAYMENT || !this._props.depositPercentage) {
      return null;
    }
    return this._props.finalAmount.multiply(this._props.depositPercentage).divide(100);
  }

  markRemainingReceived(actorId?: string): void {
    const remainingAmount = this._props.finalAmount.subtract(this._props.paidAmount);
    if (remainingAmount.isGreaterThan(Money.zero(this._props.currency))) {
      this.applyPayment(remainingAmount, actorId);
    }
  }

  void(reason: string, actorId?: string): void {
    this._props.paymentStatus = PaymentStatus.DEPOSIT_REJECTED;
    this._props.updatedAt = new Date();
    this.addStatusHistory(this._props.status, `Payment voided: ${reason.trim()}`, actorId);
  }

  recordPaymentFailure(reason: string, actorId?: string): void {
    this._props.paymentStatus = PaymentStatus.DEPOSIT_REJECTED;
    this._props.updatedAt = new Date();
    this.addStatusHistory(this._props.status, `Payment failed/rejected: ${reason.trim()}`, actorId);
  }

  requestRefund(amount: Money, reason: string, actorId?: string): void {
    const aggregateId = this.id.toString();
    this.addStatusHistory(
      this._props.status,
      `Refund requested: ${reason.trim()} (Amount: ${amount.toString()})`,
      actorId,
    );
    this.addEvent(
      new RefundRequestedEvent(aggregateId, {
        orderNumber: this._props.orderNumber.toString(),
        userId: this._props.userId,
        amount: Number(amount.cents),
        reason: reason.trim(),
        reasonCategory: RefundReasonCategory.OTHER,
        requestedBy: actorId || 'unknown',
      }),
    );
  }

  addNote(note: string, actorId?: string): void {
    const trimmedNote = note.trim();
    this._props.notes = this._props.notes ? `${this._props.notes}\n${trimmedNote}` : trimmedNote;
    this._props.updatedAt = new Date();
    this.addStatusHistory(this._props.status, `Note added: ${trimmedNote}`, actorId);
  }

  softDelete(actorId: string): void {
    if (this._props.status === OrderStatus.COMPLETED) {
      throw new CompletedOrderDeletionException({ status: this._props.status });
    }
    this._props.deletedAt = new Date();
    this._props.deletedBy = actorId;
    this._props.updatedAt = new Date();
    this.addStatusHistory(this._props.status, 'Order soft-deleted', actorId);
  }

  recordRefund(amount: Money, actorId?: string): void {
    this._props.refundedAmount = this._props.refundedAmount.add(amount);
    this._props.updatedAt = new Date();

    if (this._props.refundedAmount.isGreaterThanOrEqual(this._props.finalAmount)) {
      this._props.paymentStatus = PaymentStatus.REFUNDED;
    }

    this.addStatusHistory(this._props.status, `Refund recorded: ${amount.toString()}`, actorId);
  }

  getRefundableBalance(): Money {
    return this._props.finalAmount.subtract(this._props.refundedAmount);
  }

  private ensureStatus(...allowedStatuses: OrderStatus[]): void {
    if (!allowedStatuses.includes(this._props.status)) {
      throw new InvalidOrderStateException({
        status: this._props.status,
        allowed: allowedStatuses,
      });
    }
  }

  private addStatusHistory(status: OrderStatus, notes: string, actorId?: string): void {
    const entry = OrderStatusHistory.createEntry({
      orderId: this._props.id.toString(),
      status,
      notes,
      createdBy: actorId ?? null,
    });
    this._props.statusHistory.push(entry);
  }

  get id(): OrderId { return this._props.id; }
  get orderNumber(): OrderNumber { return this._props.orderNumber; }
  get customerId(): CustomerId { return this._props.customerId; }
  get userId(): string { return this._props.userId; }
  get status(): OrderStatus { return this._props.status; }
  get finalAmount(): Money { return this._props.finalAmount; }
  get currency(): string { return this._props.currency; }
  get items(): ReadonlyArray<OrderItem> { return this._props.items; }
  get statusHistory(): ReadonlyArray<OrderStatusHistory> { return this._props.statusHistory; }
  get idempotencyKey(): string { return this._props.idempotencyKey; }
  get driverId(): DriverId | null { return this._props.driverId; }
  get deliveryAddressId(): AddressId | null { return this._props.deliveryAddressId; }
  get deliveryAddressSnapshot(): ShippingAddressSnapshot { return this._props.deliveryAddressSnapshot; }
  get promoCodeId(): string | null { return this._props.promoCodeId; }
  get orderDate(): Date { return this._props.orderDate; }
  get updatedAt(): Date { return this._props.updatedAt; }
  get totalAmount(): Money { return this._props.totalAmount; }
  get paidAmount(): Money { return this._props.paidAmount; }
  get discount(): Money { return this._props.discount; }
  get deliveryFee(): Money { return this._props.deliveryFee; }
  get tax(): Money { return this._props.tax; }
  get paymentStatus(): PaymentStatus { return this._props.paymentStatus; }
  get paymentMethod(): PaymentMethod | null { return this._props.paymentMethod; }
  get deliveryStatus(): DeliveryStatus { return this._props.deliveryStatus; }
  get driverPhone(): string { return this._props.driverPhone; }
  get estimatedDelivery(): Date | null { return this._props.estimatedDelivery; }
  get actualDelivery(): Date | null { return this._props.actualDelivery; }
  get deliverySlotId(): string | null { return this._props.deliverySlotId; }
  get conflictResolution(): ConflictResolution { return this._props.conflictResolution; }
  get notes(): string | null { return this._props.notes; }
  get cancellationReason(): string | null { return this._props.cancellationReason; }
  get refundedAmount(): Money { return this._props.refundedAmount; }
  get depositPercentage(): number | null { return this._props.depositPercentage; }
  get paymentDeadline(): Date | null { return this._props.paymentDeadline; }
  get deletedAt(): Date | null { return this._props.deletedAt; }
  get deletedBy(): string | null { return this._props.deletedBy; }

  toObject(): OrderProps {
    return {
      ...this._props,
      items: [...this._props.items],
      statusHistory: [...this._props.statusHistory],
    };
  }

  getOriginalState(): OrderProps {
    return {
      ...this._props,
      items: [...this._props.items],
      statusHistory: [...this._props.statusHistory],
    };
  }

  public canBeRefunded(at: Date = new Date()): void {
    if (this.status !== OrderStatus.COMPLETED) {
      throw new RefundRequestNotCompletedOrderException({
        orderId: this.id.toString(),
        status: this.status,
      });
    }

    if (this.actualDelivery) {
      const refundDeadline = this.addDays(this.actualDelivery, 14);
      if (at > refundDeadline)
        throw new RefundWindowExpiredException({
          orderId: this.id.toString(),
          deadline: refundDeadline,
        });
    }
  }

  private addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }

  public validateRefundAmount(amount: Money): void {
    const refundableBalance = this.getRefundableBalance();
    if (amount.isGreaterThan(refundableBalance)) {
      throw new RefundExceedsBalanceException({
        orderId: this.id.toString(),
        amount: amount.toString(),
        balance: refundableBalance.toString(),
      });
    }
  }

  toPersistence(): OrderPersistenceProps {
    return {
      id: this._props.id.toString(),
      orderNumber: this._props.orderNumber.toString(),
      version: this.version,
      idempotencyKey: this._props.idempotencyKey,
      customerId: this._props.customerId.toString(),
      userId: this._props.userId,
      driverId: this._props.driverId ? this._props.driverId.toString() : null,
      deliveryAddressId: this._props.deliveryAddressId
        ? this._props.deliveryAddressId.toString()
        : null,
      deliveryAddressSnapshot: this._props.deliveryAddressSnapshot.toJson(),
      promoCodeId: this._props.promoCodeId,
      orderDate: this._props.orderDate,
      updatedAt: this._props.updatedAt,
      status: this._props.status,
      deliveryStatus: this._props.deliveryStatus,
      deliveryType: this._props.deliveryType,
      paymentStatus: this._props.paymentStatus,
      paymentMethod: this._props.paymentMethod,
      depositPercentage: this._props.depositPercentage,
      paymentDeadline: this._props.paymentDeadline,
      totalAmount: this._props.totalAmount.cents,
      paidAmount: this._props.paidAmount.cents,
      discount: this._props.discount.cents,
      deliveryFee: this._props.deliveryFee.cents,
      tax: this._props.tax.cents,
      finalAmount: this._props.finalAmount.cents,
      refundedAmount: this._props.refundedAmount.cents,
      currency: this._props.currency,
      driverPhone: this._props.driverPhone,
      estimatedDelivery: this._props.estimatedDelivery,
      actualDelivery: this._props.actualDelivery,
      deliverySlotId: this._props.deliverySlotId,
      conflictResolution: this._props.conflictResolution,
      notes: this._props.notes,
      cancellationReason: this._props.cancellationReason,
      deletedAt: this._props.deletedAt,
      deletedBy: this._props.deletedBy,
      items: this._props.items.map((item) => item.toPersistence()),
      statusHistory: this._props.statusHistory.map((history) => history.toPersistence()),
    };
  }
}

