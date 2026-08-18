export interface EmailDispatchParams {
  to: string;
  subject: string;
  body: string;
  from?: string;
  correlationId?: string;
}

export interface EmailProviderResponse {
  success: boolean;
  messageId?: string;
  error?: string;
}

export abstract class IEmailProvider {
  abstract send(params: EmailDispatchParams): Promise<EmailProviderResponse>;
}
