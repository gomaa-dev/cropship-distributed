import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { UserController } from './controllers/user.controller';
import { ProductController } from './controllers/product.controller';
import { OrderController } from './controllers/order.controller';
import { PaymentController } from './controllers/payment.controller';
import { LogisticsController } from './controllers/logistics.controller';
import { CustomerController } from './controllers/customer.controller';
import { SearchController } from './controllers/search.controller';
import { AuthController } from './controllers/auth.controller';
import { AdminController } from './controllers/admin.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'AUTH_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'auth',
          protoPath: join(__dirname, '../proto/auth.proto'),
          url: process.env.AUTH_SERVICE_URL || 'localhost:50050',
        },
      },
      {
        name: 'USER_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'user',
          protoPath: join(__dirname, '../proto/user.proto'),
          url: process.env.USER_SERVICE_URL || 'localhost:50051',
        },
      },
      {
        name: 'PRODUCT_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'product',
          protoPath: join(__dirname, '../proto/product.proto'),
          url: process.env.PRODUCT_SERVICE_URL || 'localhost:50052',
        },
      },
      {
        name: 'ORDER_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'order',
          protoPath: join(__dirname, '../proto/order.proto'),
          url: process.env.ORDER_SERVICE_URL || 'localhost:50053',
        },
      },
      {
        name: 'PAYMENT_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'payment',
          protoPath: join(__dirname, '../proto/payment.proto'),
          url: process.env.PAYMENT_SERVICE_URL || 'localhost:50054',
        },
      },
      {
        name: 'LOGISTICS_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'logistics',
          protoPath: join(__dirname, '../proto/logistics.proto'),
          url: process.env.LOGISTICS_SERVICE_URL || 'localhost:50055',
        },
      },
      {
        name: 'CUSTOMER_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'customer',
          protoPath: join(__dirname, '../proto/customer.proto'),
          url: process.env.CUSTOMER_SERVICE_URL || 'localhost:50056',
        },
      },
      {
        name: 'SUPPLIER_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'supplier',
          protoPath: join(__dirname, '../proto/supplier.proto'),
          url: process.env.SUPPLIER_SERVICE_URL || 'localhost:50059',
        },
      },
      {
        name: 'PROMOTION_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'promotion',
          protoPath: join(__dirname, '../proto/promotion.proto'),
          url: process.env.PROMOTION_SERVICE_URL || 'localhost:50060',
        },
      },
      {
        name: 'SEARCH_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'search',
          protoPath: join(__dirname, '../proto/search.proto'),
          url: process.env.SEARCH_SERVICE_URL || 'localhost:50058',
        },
      },
      {
        name: 'ADMIN_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'admin',
          protoPath: join(__dirname, '../proto/admin.proto'),
          url: process.env.ADMIN_SERVICE_URL || 'localhost:50061',
        },
      },
    ]),
  ],
  controllers: [
    AuthController,
    UserController,
    ProductController,
    OrderController,
    PaymentController,
    LogisticsController,
    CustomerController,
    SearchController,
    AdminController,
  ],
})
export class ApiGatewayModule {}
