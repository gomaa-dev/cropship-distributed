import { Injectable } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class QueueIdempotencyGuard {
  private readonly DEFAULT_PREFIX = 'idempotency:event:';
  private readonly TTL = 60 * 60 * 48; // 48 hours
  private readonly redis: Redis;

  constructor() {
    this.redis = new Redis({
      host: process.env.REDIS_HOST || 'localhost',
      port: Number(process.env.REDIS_PORT) || 6379,
    });
  }

  async canProcess(eventId: string, customPrefix?: string): Promise<boolean> {
    const key = `${customPrefix || this.DEFAULT_PREFIX}${eventId}`;
    const result = await this.redis.set(
      key,
      'processing',
      'EX',
      this.TTL,
      'NX',
    );
    return result === 'OK';
  }

  async complete(eventId: string, customPrefix?: string): Promise<void> {
    const key = `${customPrefix || this.DEFAULT_PREFIX}${eventId}`;
    await this.redis.set(key, 'completed', 'EX', this.TTL);
  }

  async fail(eventId: string, customPrefix?: string): Promise<void> {
    const key = `${customPrefix || this.DEFAULT_PREFIX}${eventId}`;
    await this.redis.del(key);
  }
}