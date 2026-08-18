import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { Money } from '@shared/domain/value-object/money.vo';

@Injectable()
export class CustomerSpendingPatternService {
  constructor(private readonly prisma: PrismaService) {}

  async recordTransaction(customerId: string, amount: Money): Promise<void> {
    const pattern = await this.prisma.customerSpendingPattern.findUnique({
      where: { customerId },
    });

    if (!pattern) {
      await this.prisma.customerSpendingPattern.create({
        data: {
          customerId,
          averageAmount: amount.cents,
          transactionCount: 1,
        },
      });
    } else {
      const newCount = pattern.transactionCount + 1;
      const newAverage = (BigInt(pattern.averageAmount) * BigInt(pattern.transactionCount) + amount.cents) / BigInt(newCount);
      
      await this.prisma.customerSpendingPattern.update({
        where: { customerId },
        data: {
          averageAmount: newAverage,
          transactionCount: newCount,
          lastUpdatedAt: new Date(),
        },
      });
    }
  }

  async getAverageAmount(customerId: string): Promise<bigint> {
    const pattern = await this.prisma.customerSpendingPattern.findUnique({
      where: { customerId },
    });
    return pattern ? BigInt(pattern.averageAmount) : 0n;
  }
}
