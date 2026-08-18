import { Injectable } from '@nestjs/common';

@Injectable()
export class ProcessGdprErasureUseCase {
  async execute(userId: string): Promise<void> {
    // Process erasure logic
  }
}
