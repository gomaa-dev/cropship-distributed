import { z } from 'zod';

export const CreateWholesalerSchema = z.object({
  businessName: z.string().min(1, { message: 'Business name is required' }),
  location: z.string().optional(),
  contactPhone: z.string().optional(),
  contactEmail: z.string().email({ message: 'Invalid email format' }).optional(),
  warehouseSize: z.number().positive().optional(),
  storageCapacity: z.number().positive().optional(),
  tradeLicense: z.string().optional(),
  taxNumber: z.string().optional(),
  deliveryRadius: z.number().positive().optional(),
  minOrderQuantity: z.number().positive().optional(),
  supplierCount: z.number().int().nonnegative().optional(),
});

export type CreateWholesalerDto = z.infer<typeof CreateWholesalerSchema>;
