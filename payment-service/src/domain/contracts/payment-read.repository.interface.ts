export interface IPaymentReadRepository {
  getPayment(id: string): Promise<any | null>;
}
