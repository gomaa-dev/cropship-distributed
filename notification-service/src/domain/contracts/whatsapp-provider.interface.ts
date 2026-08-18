export interface WhatsAppDispatchParams {
  to: string;
  templateName: string;
  languageCode: string;
  components?: any[];
  correlationId?: string;
}

export interface WhatsAppProviderResponse {
  success: boolean;
  messageId?: string;
  error?: string;
}

export abstract class IWhatsAppProvider {
  abstract send(params: WhatsAppDispatchParams): Promise<WhatsAppProviderResponse>;
}
