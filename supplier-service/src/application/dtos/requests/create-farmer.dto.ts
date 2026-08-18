import { z } from 'zod';

export const CreateFarmerSchema = z.object({
  businessName: z.string().min(1, { message: 'Business name is required' }),
  location: z.string().optional(),
  contactPhone: z.string().optional(),
  contactEmail: z.string().email({ message: 'Invalid email format' }).optional(),
  farmSize: z.number().positive('Farm size must be positive').optional(),
  farmType: z.string().optional(),
  organicCertified: z.boolean().optional(),
  certifications: z.array(z.string()).optional(),
  irrigationType: z.string().optional(),
  soilType: z.string().optional(),
});

export type CreateFarmerDto = z.infer<typeof CreateFarmerSchema>;
