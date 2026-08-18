export abstract class IOrderCustomerGateway {
  abstract findByUserId(userId: string): Promise<{ customerId: string } | null>;
}

