import { z } from 'zod';

export interface ProductSpecifications {
  grade?: 'A' | 'B' | 'C' | 'D';
  farmingMethod?: 'TRADITIONAL' | 'HYDROPONIC' | 'GREENHOUSE' | 'ORGANIC';
  packagingType?: 'BURLAP_BAGS' | 'PLASTIC_BAGS' | 'SACKS' | 'TRAYS';
  coolingRequirement?: 'REFRIGERATED' | 'NOT_REFRIGERATED';
}

export const ProductSpecificationsSchema = z.object({
  grade: z.enum(['A', 'B', 'C', 'D']).optional(),
  farmingMethod: z.enum(['TRADITIONAL', 'HYDROPONIC', 'GREENHOUSE', 'ORGANIC']).optional(),
  packagingType: z.enum(['BURLAP_BAGS', 'PLASTIC_BAGS', 'SACKS', 'TRAYS']).optional(),
  coolingRequirement: z.enum(['REFRIGERATED', 'NOT_REFRIGERATED']).optional(),
}).strict();
