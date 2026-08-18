
Object.defineProperty(exports, "__esModule", { value: true });

const {
  Decimal,
  objectEnumValues,
  makeStrictEnum,
  Public,
  getRuntime,
  skip
} = require('./runtime/index-browser.js')


const Prisma = {}

exports.Prisma = Prisma
exports.$Enums = {}

/**
 * Prisma Client JS version: 5.22.0
 * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
 */
Prisma.prismaVersion = {
  client: "5.22.0",
  engine: "605197351a3c8bdd595af2d2a9bc3025bca48ea2"
}

Prisma.PrismaClientKnownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientKnownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)};
Prisma.PrismaClientUnknownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientUnknownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientRustPanicError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientRustPanicError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientInitializationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientInitializationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientValidationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientValidationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.NotFoundError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`NotFoundError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`sqltag is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.empty = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`empty is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.join = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`join is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.raw = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`raw is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.getExtensionContext is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.defineExtension = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.defineExtension is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}

/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull
Prisma.JsonNull = objectEnumValues.instances.JsonNull
Prisma.AnyNull = objectEnumValues.instances.AnyNull

Prisma.NullTypes = {
  DbNull: objectEnumValues.classes.DbNull,
  JsonNull: objectEnumValues.classes.JsonNull,
  AnyNull: objectEnumValues.classes.AnyNull
}



/**
 * Enums
 */

exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
  ReadUncommitted: 'ReadUncommitted',
  ReadCommitted: 'ReadCommitted',
  RepeatableRead: 'RepeatableRead',
  Serializable: 'Serializable'
});

exports.Prisma.OrderScalarFieldEnum = {
  id: 'id',
  orderNumber: 'orderNumber',
  version: 'version',
  idempotencyKey: 'idempotencyKey',
  customerId: 'customerId',
  userId: 'userId',
  driverId: 'driverId',
  deliveryAddressId: 'deliveryAddressId',
  deliveryAddressSnapshot: 'deliveryAddressSnapshot',
  promoCodeId: 'promoCodeId',
  orderDate: 'orderDate',
  updatedAt: 'updatedAt',
  status: 'status',
  deliveryStatus: 'deliveryStatus',
  deliveryType: 'deliveryType',
  paymentStatus: 'paymentStatus',
  paymentMethod: 'paymentMethod',
  depositPercentage: 'depositPercentage',
  paymentDeadline: 'paymentDeadline',
  totalAmount: 'totalAmount',
  paidAmount: 'paidAmount',
  discount: 'discount',
  deliveryFee: 'deliveryFee',
  tax: 'tax',
  finalAmount: 'finalAmount',
  refundedAmount: 'refundedAmount',
  currency: 'currency',
  driverPhone: 'driverPhone',
  estimatedDelivery: 'estimatedDelivery',
  actualDelivery: 'actualDelivery',
  deliverySlotId: 'deliverySlotId',
  conflictResolution: 'conflictResolution',
  cancellationReason: 'cancellationReason',
  deletedAt: 'deletedAt',
  deletedBy: 'deletedBy'
};

exports.Prisma.OrderItemScalarFieldEnum = {
  id: 'id',
  orderId: 'orderId',
  productId: 'productId',
  productNameEn: 'productNameEn',
  productNameAr: 'productNameAr',
  unit: 'unit',
  priceUnit: 'priceUnit',
  quantity: 'quantity',
  unitPrice: 'unitPrice',
  originalUnitPrice: 'originalUnitPrice',
  subtotal: 'subtotal'
};

exports.Prisma.OrderNoteScalarFieldEnum = {
  id: 'id',
  orderId: 'orderId',
  note: 'note',
  createdAt: 'createdAt'
};

exports.Prisma.RefundRequestScalarFieldEnum = {
  id: 'id',
  orderId: 'orderId',
  paymentId: 'paymentId',
  amount: 'amount',
  reasonCategory: 'reasonCategory',
  reasonDetails: 'reasonDetails',
  status: 'status',
  requestedBy: 'requestedBy',
  approvedBy: 'approvedBy',
  rejectedBy: 'rejectedBy',
  rejectionReason: 'rejectionReason',
  notes: 'notes',
  restockingFee: 'restockingFee',
  createdAt: 'createdAt',
  processedAt: 'processedAt',
  updatedAt: 'updatedAt',
  version: 'version'
};

exports.Prisma.DeliveryOptionScalarFieldEnum = {
  id: 'id',
  type: 'type',
  displayNameEn: 'displayNameEn',
  displayNameAr: 'displayNameAr',
  feeCents: 'feeCents',
  minimumOrderCents: 'minimumOrderCents',
  etaHours: 'etaHours',
  isActive: 'isActive',
  displayOrder: 'displayOrder',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.CartScalarFieldEnum = {
  id: 'id',
  customerId: 'customerId',
  status: 'status',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt',
  deletedAt: 'deletedAt',
  deletedBy: 'deletedBy',
  version: 'version',
  totalQuantity: 'totalQuantity',
  totalPrice: 'totalPrice',
  currency: 'currency'
};

exports.Prisma.CartItemScalarFieldEnum = {
  id: 'id',
  cartId: 'cartId',
  productId: 'productId',
  quantity: 'quantity',
  unitPrice: 'unitPrice',
  originalUnitPrice: 'originalUnitPrice',
  subtotal: 'subtotal',
  imageUrl: 'imageUrl',
  minQuantity: 'minQuantity',
  maxQuantity: 'maxQuantity',
  stepQuantity: 'stepQuantity',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.SagaLogScalarFieldEnum = {
  id: 'id',
  sagaId: 'sagaId',
  sagaType: 'sagaType',
  status: 'status',
  payload: 'payload',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.OutboxEventScalarFieldEnum = {
  id: 'id',
  aggregateType: 'aggregateType',
  aggregateId: 'aggregateId',
  eventType: 'eventType',
  payload: 'payload',
  status: 'status',
  retryCount: 'retryCount',
  createdAt: 'createdAt',
  processedAt: 'processedAt'
};

exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};

exports.Prisma.JsonNullValueInput = {
  JsonNull: Prisma.JsonNull
};

exports.Prisma.QueryMode = {
  default: 'default',
  insensitive: 'insensitive'
};

exports.Prisma.JsonNullValueFilter = {
  DbNull: Prisma.DbNull,
  JsonNull: Prisma.JsonNull,
  AnyNull: Prisma.AnyNull
};

exports.Prisma.NullsOrder = {
  first: 'first',
  last: 'last'
};
exports.OrderStatus = exports.$Enums.OrderStatus = {
  PENDING_CONFIRMATION: 'PENDING_CONFIRMATION',
  PENDING_PAYMENT: 'PENDING_PAYMENT',
  PARTIALLY_PAID: 'PARTIALLY_PAID',
  PROCESSING: 'PROCESSING',
  SHIPPED: 'SHIPPED',
  COMPLETED: 'COMPLETED',
  COMPLETED_DEPOSIT_FORFEITED: 'COMPLETED_DEPOSIT_FORFEITED',
  CANCELLED: 'CANCELLED'
};

exports.DeliveryStatus = exports.$Enums.DeliveryStatus = {
  PENDING: 'PENDING',
  PROCESSING: 'PROCESSING',
  AVAILABLE: 'AVAILABLE',
  ASSIGNED: 'ASSIGNED',
  PICKED_UP: 'PICKED_UP',
  IN_TRANSIT: 'IN_TRANSIT',
  DELIVERED: 'DELIVERED',
  FAILED: 'FAILED',
  CANCELLED: 'CANCELLED'
};

exports.DeliveryType = exports.$Enums.DeliveryType = {
  REGULAR: 'REGULAR',
  SAVE: 'SAVE'
};

exports.PaymentStatus = exports.$Enums.PaymentStatus = {
  PENDING: 'PENDING',
  FULL_PAYMENT_SUBMITTED: 'FULL_PAYMENT_SUBMITTED',
  FULL_PAYMENT_CONFIRMED: 'FULL_PAYMENT_CONFIRMED',
  FULL_PAYMENT_REJECTED: 'FULL_PAYMENT_REJECTED',
  DEPOSIT_SUBMITTED: 'DEPOSIT_SUBMITTED',
  DEPOSIT_CONFIRMED: 'DEPOSIT_CONFIRMED',
  DEPOSIT_REJECTED: 'DEPOSIT_REJECTED',
  REMAINING_REQUESTED: 'REMAINING_REQUESTED',
  REMAINING_SUBMITTED: 'REMAINING_SUBMITTED',
  REMAINING_CONFIRMED: 'REMAINING_CONFIRMED',
  REMAINING_REJECTED: 'REMAINING_REJECTED'
};

exports.PaymentMethod = exports.$Enums.PaymentMethod = {
  FULL_PAYMENT: 'FULL_PAYMENT',
  SPLIT_PAYMENT: 'SPLIT_PAYMENT'
};

exports.ConflictResolution = exports.$Enums.ConflictResolution = {
  SUBSTITUTE: 'SUBSTITUTE',
  REMOVE: 'REMOVE',
  CALL: 'CALL'
};

exports.RefundReasonCategory = exports.$Enums.RefundReasonCategory = {
  DAMAGED: 'DAMAGED',
  WRONG_ITEM: 'WRONG_ITEM',
  CHANGED_MIND: 'CHANGED_MIND',
  DEFECTIVE: 'DEFECTIVE',
  OTHER: 'OTHER'
};

exports.RefundRequestStatus = exports.$Enums.RefundRequestStatus = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED'
};

exports.CartStatus = exports.$Enums.CartStatus = {
  ACTIVE: 'ACTIVE',
  CONVERTED: 'CONVERTED'
};

exports.OutboxStatus = exports.$Enums.OutboxStatus = {
  PENDING: 'PENDING',
  RELAYED: 'RELAYED',
  FAILED: 'FAILED'
};

exports.Prisma.ModelName = {
  Order: 'Order',
  OrderItem: 'OrderItem',
  OrderNote: 'OrderNote',
  RefundRequest: 'RefundRequest',
  DeliveryOption: 'DeliveryOption',
  Cart: 'Cart',
  CartItem: 'CartItem',
  SagaLog: 'SagaLog',
  OutboxEvent: 'OutboxEvent'
};

/**
 * This is a stub Prisma Client that will error at runtime if called.
 */
class PrismaClient {
  constructor() {
    return new Proxy(this, {
      get(target, prop) {
        let message
        const runtime = getRuntime()
        if (runtime.isEdge) {
          message = `PrismaClient is not configured to run in ${runtime.prettyName}. In order to run Prisma Client on edge runtime, either:
- Use Prisma Accelerate: https://pris.ly/d/accelerate
- Use Driver Adapters: https://pris.ly/d/driver-adapters
`;
        } else {
          message = 'PrismaClient is unable to run in this browser environment, or has been bundled for the browser (running in `' + runtime.prettyName + '`).'
        }
        
        message += `
If this is unexpected, please open an issue: https://pris.ly/prisma-prisma-bug-report`

        throw new Error(message)
      }
    })
  }
}

exports.PrismaClient = PrismaClient

Object.assign(exports, Prisma)
