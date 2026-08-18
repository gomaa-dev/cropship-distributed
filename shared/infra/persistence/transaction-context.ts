import { Prisma } from '@prisma/client';

export interface TransactionContext {
  tx: Prisma.TransactionClient;
}
