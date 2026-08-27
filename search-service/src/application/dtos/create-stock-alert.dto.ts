import { z } from 'zod';

export const CreateStockAlertSchema = z.object({
  productId: z.string().uuid(),
});

export type CreateStockAlertDto = z.infer<typeof CreateStockAlertSchema>;
