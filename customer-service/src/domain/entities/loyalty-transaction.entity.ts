export interface LoyaltyTransactionProps {
  id: string;
  customerId: string;
  points: number;
  type: string;
  reason: string;
  createdAt: Date;
}
export class LoyaltyTransaction {
  public readonly id: string;
  public readonly customerId: string;
  public readonly points: number;
  public readonly type: string;
  public readonly reason: string;
  public readonly createdAt: Date;
  constructor(props: LoyaltyTransactionProps) {
    this.id = props.id;
    this.customerId = props.customerId;
    this.points = props.points;
    this.type = props.type;
    this.reason = props.reason;
    this.createdAt = props.createdAt;
  }
}
