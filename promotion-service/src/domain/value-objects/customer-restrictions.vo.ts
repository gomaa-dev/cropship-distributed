export class CustomerRestrictions {
  private constructor(
    private readonly _restrictToCustomerIds: string[],
    private readonly _restrictToFirstOrder: boolean,
  ) {}

  static create(data: {
    restrictToCustomerIds?: string[];
    restrictToFirstOrder?: boolean;
  }): CustomerRestrictions {
    return new CustomerRestrictions(
      data.restrictToCustomerIds ?? [],
      data.restrictToFirstOrder ?? false
    );
  }

  canCustomerUse(customerId: string, isFirstOrder: boolean): boolean {
    if (this._restrictToFirstOrder && !isFirstOrder) return false;
    
    if (this._restrictToCustomerIds.length > 0) {
      return this._restrictToCustomerIds.includes(customerId);
    }
    
    return true;
  }

  get restrictToCustomerIds(): string[] { return [...this._restrictToCustomerIds]; }
  get restrictToFirstOrder(): boolean { return this._restrictToFirstOrder; }
}
