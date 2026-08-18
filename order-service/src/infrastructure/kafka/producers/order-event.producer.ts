import { Injectable, Inject } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';

@Injectable()
export class OrderEventProducer {
  constructor(
    @Inject('KAFKA_CLIENT') private readonly kafkaClient: ClientKafka,
  ) {}

  async publish(topic: string, key: string, payload: any): Promise<void> {
    this.kafkaClient.emit(topic, {
      key,
      value: JSON.stringify(payload),
    });
  }
}
