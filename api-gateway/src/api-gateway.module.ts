import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';

// ── Order service ──
import { OrderGatewayController } from './controllers/order-gateway.controller';
import { CartGatewayController } from './controllers/cart-gateway.controller';
import { RefundGatewayController } from './controllers/refund-gateway.controller';
import { DeliveryOptionGatewayController } from './controllers/delivery-option-gateway.controller';

// ── Admin service ──
import { ActionManagementGatewayController } from './controllers/action-management-gateway.controller';
import { AdminAdminManagementGatewayController } from './controllers/admin-admin-management-gateway.controller';
import { AdminCustomerGatewayController } from './controllers/admin-customer-gateway.controller';
import { AdminDeliveryGatewayController } from './controllers/admin-delivery-gateway.controller';
import { AdminDlqGatewayController } from './controllers/admin-dlq-gateway.controller';
import { AdminGatewayController } from './controllers/admin-gateway.controller';
import { AdminOrderGatewayController } from './controllers/admin-order-gateway.controller';
import { AdminPromoGatewayController } from './controllers/admin-promo-gateway.controller';
import { AdminRefundGatewayController } from './controllers/admin-refund-gateway.controller';
import { AdminSupplierGatewayController } from './controllers/admin-supplier-gateway.controller';
import { AuditManagementGatewayController } from './controllers/audit-management-gateway.controller';
import { CaseGatewayController } from './controllers/case-gateway.controller';
import { DepartmentGatewayController } from './controllers/department-gateway.controller';

// ── Auth service ──
import { AuthGatewayController } from './controllers/auth-gateway.controller';
import { DeepLinkingGatewayController } from './controllers/deep-linking-gateway.controller';

// ── Catalog / Product service ──
import { AdminProductGatewayController } from './controllers/admin-product-gateway.controller';
import { CategoryGatewayController } from './controllers/category-gateway.controller';
import { ProductGatewayController } from './controllers/product-gateway.controller';

// ── Customer service ──
import { CustomerAddressGatewayController } from './controllers/customer-address-gateway.controller';
import { CustomerGatewayController } from './controllers/customer-gateway.controller';

// ── Logistics service ──
import { DeliveryGatewayController } from './controllers/delivery-gateway.controller';
import { DriverGatewayController } from './controllers/driver-gateway.controller';
import { LocationGatewayController } from './controllers/location-gateway.controller';
import { LogisticsGatewayController } from './controllers/logistics-gateway.controller';

// ── Notification service ──
import { NotificationDispatchGatewayController } from './controllers/notification-dispatch-gateway.controller';
import { NotificationGatewayController } from './controllers/notification-gateway.controller';
import { NotificationSettingsGatewayController } from './controllers/notification-settings-gateway.controller';
import { NotificationTemplateGatewayController } from './controllers/notification-template-gateway.controller';
import { WhatsappWebhookGatewayController } from './controllers/whatsapp-webhook-gateway.controller';

// ── Payment service ──
import { PaymentGatewayController } from './controllers/payment-gateway.controller';

// ── Promotion service ──
import { AdCarouselGatewayController } from './controllers/ad-carousel-gateway.controller';
import { CampaignGatewayController } from './controllers/campaign-gateway.controller';
import { CheckoutPromoGatewayController } from './controllers/checkout-promo-gateway.controller';
import { PromoCodeGatewayController } from './controllers/promo-code-gateway.controller';
import { PromotionGatewayController } from './controllers/promotion-gateway.controller';

// ── Search service ──
import { AdminSearchGatewayController } from './controllers/admin-search-gateway.controller';
import { SearchGatewayController } from './controllers/search-gateway.controller';
import { SearchHistoryGatewayController } from './controllers/search-history-gateway.controller';
import { StockAlertGatewayController } from './controllers/stock-alert-gateway.controller';

// ── Supplier service ──
import { SupplierGatewayController } from './controllers/supplier-gateway.controller';

// ── User service ──
import { AdminUserManagementGatewayController } from './controllers/admin-user-management-gateway.controller';
import { MeGatewayController } from './controllers/me-gateway.controller';
import { UserDeviceGatewayController } from './controllers/user-device-gateway.controller';
import { UserGatewayController } from './controllers/user-gateway.controller';

const standardLoaderOptions = {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
};

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'AUTH_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'auth',
          protoPath: join(process.cwd(), 'shared/proto/generated/auth.proto'),
          url: process.env.AUTH_SERVICE_URL || 'auth-service-srv:50050',
          loader: standardLoaderOptions,
        },
      },
      {
        name: 'USER_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'user',
          protoPath: join(process.cwd(), 'shared/proto/generated/user.proto'),
          url: process.env.USER_SERVICE_URL || 'user-service-srv:50051',
          loader: standardLoaderOptions,
        },
      },
      {
        name: 'PRODUCT_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'product',
          protoPath: join(process.cwd(), 'shared/proto/generated/product.proto'),
          url: process.env.PRODUCT_SERVICE_URL || 'catalog-product-service-srv:50052',
          loader: standardLoaderOptions,
        },
      },
      {
        name: 'ORDER_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'order',
          protoPath: join(process.cwd(), 'shared/proto/generated/order.proto'),
          url: process.env.ORDER_SERVICE_URL || 'order-service-srv:50053',
          loader: standardLoaderOptions,
        },
      },
      {
        name: 'PAYMENT_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'payment',
          protoPath: join(process.cwd(), 'shared/proto/generated/payment.proto'),
          url: process.env.PAYMENT_SERVICE_URL || 'payment-service-srv:50054',
          loader: standardLoaderOptions,
        },
      },
      {
        name: 'LOGISTICS_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'logistics',
          protoPath: join(process.cwd(), 'shared/proto/generated/logistics.proto'),
          url: process.env.LOGISTICS_SERVICE_URL || 'logistics-service-srv:50055',
          loader: standardLoaderOptions,
        },
      },
      {
        name: 'CUSTOMER_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'customer',
          protoPath: join(process.cwd(), 'shared/proto/generated/customer.proto'),
          url: process.env.CUSTOMER_SERVICE_URL || 'customer-service-srv:50056',
          loader: standardLoaderOptions,
        },
      },
      {
        name: 'SUPPLIER_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'supplier',
          protoPath: join(process.cwd(), 'shared/proto/generated/supplier.proto'),
          url: process.env.SUPPLIER_SERVICE_URL || 'supplier-service-srv:50059',
          loader: standardLoaderOptions,
        },
      },
      {
        name: 'PROMOTION_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'promotion',
          protoPath: join(process.cwd(), 'shared/proto/generated/promotion.proto'),
          url: process.env.PROMOTION_SERVICE_URL || 'promotion-service-srv:50060',
          loader: standardLoaderOptions,
        },
      },
      {
        name: 'SEARCH_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'search',
          protoPath: join(process.cwd(), 'shared/proto/generated/search.proto'),
          url: process.env.SEARCH_SERVICE_URL || 'search-service-srv:50058',
          loader: standardLoaderOptions,
        },
      },
      {
        name: 'ADMIN_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'admin',
          protoPath: join(process.cwd(), 'shared/proto/generated/admin.proto'),
          url: process.env.ADMIN_SERVICE_URL || 'admin-service-srv:50061',
          loader: standardLoaderOptions,
        },
      },
      {
        name: 'NOTIFICATION_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'notification',
          protoPath: join(process.cwd(), 'shared/proto/generated/notification.proto'),
          url: process.env.NOTIFICATION_SERVICE_URL || 'notification-service-srv:50057',
          loader: standardLoaderOptions,
        },
      },
    ]),
  ],
  controllers: [
    OrderGatewayController,
    CartGatewayController,
    RefundGatewayController,
    DeliveryOptionGatewayController,

    ActionManagementGatewayController,
    AdminAdminManagementGatewayController,
    AdminCustomerGatewayController,
    AdminDeliveryGatewayController,
    AdminDlqGatewayController,
    AdminGatewayController,
    AdminOrderGatewayController,
    AdminPromoGatewayController,
    AdminRefundGatewayController,
    AdminSupplierGatewayController,
    AuditManagementGatewayController,
    CaseGatewayController,
    DepartmentGatewayController,

    AuthGatewayController,
    DeepLinkingGatewayController,

    AdminProductGatewayController,
    CategoryGatewayController,
    ProductGatewayController,

    CustomerAddressGatewayController,
    CustomerGatewayController,

    DeliveryGatewayController,
    DriverGatewayController,
    LocationGatewayController,
    LogisticsGatewayController,

    NotificationDispatchGatewayController,
    NotificationGatewayController,
    NotificationSettingsGatewayController,
    NotificationTemplateGatewayController,
    WhatsappWebhookGatewayController,

    PaymentGatewayController,

    AdCarouselGatewayController,
    CampaignGatewayController,
    CheckoutPromoGatewayController,
    PromoCodeGatewayController,
    PromotionGatewayController,

    AdminSearchGatewayController,
    SearchGatewayController,
    SearchHistoryGatewayController,
    StockAlertGatewayController,

    SupplierGatewayController,

    AdminUserManagementGatewayController,
    MeGatewayController,
    UserDeviceGatewayController,
    UserGatewayController,
  ],
})
export class ApiGatewayModule {}
