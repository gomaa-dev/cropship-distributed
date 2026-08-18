export class CustomerNotFoundException extends Error {
  constructor(public readonly criteria: any) {
    super(`Customer not found with criteria: ${JSON.stringify(criteria)}`);
    this.name = 'CustomerNotFoundException';
  }
}
