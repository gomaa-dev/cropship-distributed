import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { TransactionContext } from '../../infra/persistence/transaction-context';

@Injectable()
export class UnitOfWork {
  constructor(private readonly prisma: PrismaService) {}

  async run<T>(work: (context: TransactionContext) => Promise<T>): Promise<T> {
    return this.prisma.$transaction(async (tx) => {
      return work({ tx });
    });
  }
}
