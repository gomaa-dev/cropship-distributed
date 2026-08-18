import { z } from 'zod';

export const UpdateSupplierSchema = z.object({
  businessName: z.string().min(1).optional(),
  location: z.string().optional(),
  contactPhone: z.string().optional(),
  contactEmail: z.string().email({ message: 'Invalid email format' }).optional(),
  
  // Farmer specific
  farmSize: z.number().positive().optional(),
  farmType: z.string().optional(),
  organicCertified: z.boolean().optional(),
  certifications: z.array(z.string()).optional(),
  irrigationType: z.string().optional(),
  soilType: z.string().optional(),

  // Wholesaler specific
  warehouseSize: z.number().positive().optional(),
  storageCapacity: z.number().positive().optional(),
  tradeLicense: z.string().optional(),
  taxNumber: z.string().optional(),
  deliveryRadius: z.number().positive().optional(),
  minOrderQuantity: z.number().positive().optional(),
  supplierCount: z.number().int().nonnegative().optional(),
});

export type UpdateSupplierDto = z.infer<typeof UpdateSupplierSchema>;
