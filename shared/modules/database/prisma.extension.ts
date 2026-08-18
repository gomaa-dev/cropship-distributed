import { PrismaClient } from '@prisma/client';

export const extendPrismaClient = (client: PrismaClient) => {
  return client.$extends({
    query: {
      $allModels: {
        async $allOperations({ model, operation, args, query }) {
          // const start = Date.now();
          try {
            return await query(args); // This is your 'next(params)' expresssion replacement
          } finally {
            // const duration = Date.now() - start;
            // Your logging logic goes here
            // console.log(`[Prisma] ${model}.${operation} took ${duration}ms`);
          }
        },
      },
    },
  });
};
