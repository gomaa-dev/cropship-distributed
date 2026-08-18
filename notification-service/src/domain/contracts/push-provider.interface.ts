export interface PushDispatchParams {
  token: string;
  title: string;
  body: string;
  data?: Record<string, string>;
  correlationId?: string;
}

export interface ProviderResponse {
  success: boolean;
  messageId?: string;
  error?: string;
}

export abstract class IPushProvider {
  abstract send(params: PushDispatchParams): Promise<ProviderResponse>;
}
