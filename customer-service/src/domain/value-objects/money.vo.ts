export interface MoneyProps {
  amount: bigint;
  currency: string;
}

export class Money {
  public readonly amount: bigint;
  public readonly currency: string;

  constructor(props: MoneyProps) {
    this.amount = props.amount;
    this.currency = props.currency;
  }
}
