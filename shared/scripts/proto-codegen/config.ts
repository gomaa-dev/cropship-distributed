import * as path from 'path';

export interface ServiceConfig {
  packageName: string;
  serviceName: string;
  dtoDir: string;
  controllerPaths: string[];
}

const ROOT = path.resolve(__dirname, '../../..');

export const SERVICE_CONFIGS: ServiceConfig[] = [
  {
    packageName: 'auth',
    serviceName: 'AuthService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'auth'),
    controllerPaths: [
      path.join(ROOT, 'auth-service', 'src', 'api', 'controllers', 'auth-grpc.controller.ts'),
      path.join(ROOT, 'auth-service', 'src', 'api', 'controllers', 'deep-linking-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'user',
    serviceName: 'UserService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'user'),
    controllerPaths: [
      path.join(ROOT, 'user-service', 'src', 'api', 'controllers', 'user-grpc.controller.ts'),
      path.join(ROOT, 'user-service', 'src', 'api', 'controllers', 'user-device-grpc.controller.ts'),
      path.join(ROOT, 'user-service', 'src', 'api', 'controllers', 'me-grpc.controller.ts'),
      path.join(ROOT, 'user-service', 'src', 'api', 'controllers', 'admin-user-management-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'order',
    serviceName: 'OrderService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'order'),
    controllerPaths: [
      path.join(ROOT, 'order-service', 'src', 'api', 'controllers', 'order-grpc.controller.ts'),
      path.join(ROOT, 'order-service', 'src', 'api', 'controllers', 'cart-grpc.controller.ts'),
      path.join(ROOT, 'order-service', 'src', 'api', 'controllers', 'delivery-option-grpc.controller.ts'),
      path.join(ROOT, 'order-service', 'src', 'api', 'controllers', 'refund-request-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'product',
    serviceName: 'ProductService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'product'),
    controllerPaths: [
      path.join(ROOT, 'catalog-product-service', 'src', 'api', 'controllers', 'product-grpc.controller.ts'),
      path.join(ROOT, 'catalog-product-service', 'src', 'api', 'controllers', 'category-grpc.controller.ts'),
      path.join(ROOT, 'catalog-product-service', 'src', 'api', 'controllers', 'admin-product-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'customer',
    serviceName: 'CustomerService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'customer'),
    controllerPaths: [
      path.join(ROOT, 'customer-service', 'src', 'api', 'controllers', 'customer-grpc.controller.ts'),
      path.join(ROOT, 'customer-service', 'src', 'api', 'controllers', 'customer-address-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'logistics',
    serviceName: 'LogisticsService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'logistics'),
    controllerPaths: [
      path.join(ROOT, 'logistics-service', 'src', 'api', 'controllers', 'delivery-grpc.controller.ts'),
      path.join(ROOT, 'logistics-service', 'src', 'api', 'controllers', 'driver-grpc.controller.ts'),
      path.join(ROOT, 'logistics-service', 'src', 'api', 'controllers', 'location-grpc.controller.ts'),
      path.join(ROOT, 'logistics-service', 'src', 'api', 'controllers', 'logistics-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'notification',
    serviceName: 'NotificationService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'notification'),
    controllerPaths: [
      path.join(ROOT, 'notification-service', 'src', 'api', 'controllers', 'notification-grpc.controller.ts'),
      path.join(ROOT, 'notification-service', 'src', 'api', 'controllers', 'notification-dispatch-grpc.controller.ts'),
      path.join(ROOT, 'notification-service', 'src', 'api', 'controllers', 'notification-settings-grpc.controller.ts'),
      path.join(ROOT, 'notification-service', 'src', 'api', 'controllers', 'notification-template-grpc.controller.ts'),
      path.join(ROOT, 'notification-service', 'src', 'api', 'controllers', 'whatsapp-webhook-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'payment',
    serviceName: 'PaymentService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'payment'),
    controllerPaths: [
      path.join(ROOT, 'payment-service', 'src', 'api', 'controllers', 'payment-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'promotion',
    serviceName: 'PromotionService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'promotion'),
    controllerPaths: [
      path.join(ROOT, 'promotion-service', 'src', 'api', 'controllers', 'promotion-grpc.controller.ts'),
      path.join(ROOT, 'promotion-service', 'src', 'api', 'controllers', 'ad-carousel-grpc.controller.ts'),
      path.join(ROOT, 'promotion-service', 'src', 'api', 'controllers', 'campaign-grpc.controller.ts'),
      path.join(ROOT, 'promotion-service', 'src', 'api', 'controllers', 'checkout-promo-grpc.controller.ts'),
      path.join(ROOT, 'promotion-service', 'src', 'api', 'controllers', 'promo-code-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'search',
    serviceName: 'SearchService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'search'),
    controllerPaths: [
      path.join(ROOT, 'search-service', 'src', 'api', 'controllers', 'search-grpc.controller.ts'),
      path.join(ROOT, 'search-service', 'src', 'api', 'controllers', 'admin-search-grpc.controller.ts'),
      path.join(ROOT, 'search-service', 'src', 'api', 'controllers', 'search-history-grpc.controller.ts'),
      path.join(ROOT, 'search-service', 'src', 'api', 'controllers', 'stock-alert-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'supplier',
    serviceName: 'SupplierService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'supplier'),
    controllerPaths: [
      path.join(ROOT, 'supplier-service', 'src', 'api', 'controllers', 'supplier-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'admin',
    serviceName: 'AdminService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'admin'),
    controllerPaths: [
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'admin-grpc.controller.ts'),
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'action-management-grpc.controller.ts'),
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'admin-admin-management-grpc.controller.ts'),
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'admin-customer-grpc.controller.ts'),
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'admin-delivery-grpc.controller.ts'),
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'admin-order-grpc.controller.ts'),
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'admin-promo-grpc.controller.ts'),
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'admin-refund-grpc.controller.ts'),
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'admin-supplier-grpc.controller.ts'),
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'audit-management-grpc.controller.ts'),
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'case-grpc.controller.ts'),
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'department-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'audit',
    serviceName: 'AuditService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'audit'),
    controllerPaths: [],
  },
];
