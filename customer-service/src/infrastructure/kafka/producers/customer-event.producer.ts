import { Injectable } from '@nestjs/common';

@Injectable()
export class CustomerEventProducer {
  async publish(topic: string, event: any): Promise<void> {}
}
