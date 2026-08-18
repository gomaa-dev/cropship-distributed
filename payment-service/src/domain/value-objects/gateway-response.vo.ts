export interface GatewayResponseProps {
  transactionId: string;
  authCode: string | null;
  errorCode: string | null;
  errorMessage: string | null;
  fraudScore: number | null;
}

export class GatewayResponse {
  private constructor(private readonly props: GatewayResponseProps) {}

  static create(props: GatewayResponseProps): GatewayResponse {
    return new GatewayResponse(props);
  }

  get transactionId(): string {
    return this.props.transactionId;
  }

  get authCode(): string | null {
    return this.props.authCode;
  }

  get errorCode(): string | null {
    return this.props.errorCode;
  }

  get errorMessage(): string | null {
    return this.props.errorMessage;
  }

  get fraudScore(): number | null {
    return this.props.fraudScore;
  }
}
