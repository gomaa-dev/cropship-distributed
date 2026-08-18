import { Injectable } from '@nestjs/common';

@Injectable()
export class PaymentEventProducer {
  async publish(topic: string, event: any): Promise<void> {
    // Publish implementation
  }
}
