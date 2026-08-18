export interface SmsDispatchParams {
  to: string;
  message: string;
  correlationId?: string;
}

export interface SmsProviderResponse {
  success: boolean;
  messageId?: string;
  error?: string;
}

export abstract class ISmsProvider {
  abstract send(params: SmsDispatchParams): Promise<SmsProviderResponse>;
}
