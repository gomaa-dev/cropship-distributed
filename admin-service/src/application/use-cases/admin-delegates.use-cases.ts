import { Injectable } from '@nestjs/common';

@Injectable()
export class AdminCustomerUseCase {
  async execute(action: string, payload: any) {
    return { target: 'customer-service', action, payload, status: 'DELEGATED' };
  }
}

@Injectable()
export class AdminLogisticsUseCase {
  async execute(action: string, payload: any) {
    return { target: 'logistics-service', action, payload, status: 'DELEGATED' };
  }
}

@Injectable()
export class AdminOrderUseCase {
  async execute(action: string, payload: any) {
    return { target: 'order-service', action, payload, status: 'DELEGATED' };
  }
}

@Injectable()
export class AdminPromoUseCase {
  async execute(action: string, payload: any) {
    return { target: 'promotion-service', action, payload, status: 'DELEGATED' };
  }
}

@Injectable()
export class AdminSupplierUseCase {
  async execute(action: string, payload: any) {
    return { target: 'supplier-service', action, payload, status: 'DELEGATED' };
  }
}

@Injectable()
export class AdminUserUseCase {
  async execute(action: string, payload: any) {
    return { target: 'user-service', action, payload, status: 'DELEGATED' };
  }
}

