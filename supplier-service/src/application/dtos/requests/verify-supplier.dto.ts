import { z } from 'zod';

export const VerifySupplierSchema = z.object({
  verified: z.boolean(),
  notes: z.string().min(1, 'Notes are required for verification/revocation'),
});

export type VerifySupplierDto = z.infer<typeof VerifySupplierSchema>;
