import { Injectable } from '@nestjs/common';

@Injectable()
export class PromoRateLimitService {
  async checkRateLimit(customerId: string): Promise<void> {
    // Stub: In a real system, this would check Redis to prevent brute-forcing promo codes
  }
}
