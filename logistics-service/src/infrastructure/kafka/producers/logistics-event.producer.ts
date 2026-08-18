// @ts-nocheck
import { Injectable, Inject } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';

@Injectable()
export class LogisticsEventProducer {
    constructor(@Inject('KAFKA_CLIENT') private client: ClientKafka) {}

    async emit(topic: string, data: any) {
        this.client.emit(topic, data);
    }
}
