import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { ICartReadRepository } from '../../../domain/contracts/cart-read.repository.interface';

@Injectable()
export class CartReadRepository implements ICartReadRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByCustomerId(customerId: string): Promise<any | null> {
    const result = await this.prisma.cart.findFirst({
      where: { customerId, status: 'ACTIVE' },
      include: { items: true },
    });
    return result;
  }
}
