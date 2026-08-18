import { Inject, Injectable } from '@nestjs/common';
import Redis from 'ioredis';
import { REDIS_CLIENT } from '../constants/cache.constants';

@Injectable()
export class QueueIdempotencyGuard {
  // Key prefix to avoid collisions with other Redis data
  private readonly DEFAULT_PREFIX = 'idempotency:event:';
  // 48 hours is the standard TTL for e-commerce idempotency
  private readonly TTL = 60 * 60 * 48;

  constructor(@Inject(REDIS_CLIENT) private readonly redis: Redis) {}
  /**
   * Attempts to claim the execution of an event.
   * Returns true if this is the first time the event is being processed.
   */
  async canProcess(eventId: string, customPrefix?: string): Promise<boolean> {
    const key = `${customPrefix || this.DEFAULT_PREFIX}${eventId}`;

    // Atomic operation: Set key only if it does not exist
    const result = await this.redis.set(
      key,
      'processing',
      'EX',
      this.TTL,
      'NX',
    );

    return result === 'OK';
  }

  /**
   * Marks the event as successfully completed.
   */
  async complete(eventId: string, customPrefix?: string): Promise<void> {
    const key = `${customPrefix || this.DEFAULT_PREFIX}${eventId}`;
    await this.redis.set(key, 'completed', 'EX', this.TTL);
  }

  /**
   * Clears the claim if a retryable error occurs.
   * This allows the next BullMQ attempt to actually run.
   */
  async fail(eventId: string, customPrefix?: string): Promise<void> {
    const key = `${customPrefix || this.DEFAULT_PREFIX}${eventId}`;
    await this.redis.del(key);
  }
}
