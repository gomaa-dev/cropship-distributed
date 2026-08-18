export interface CreateFarmerCommand {
  readonly userId: string;
  readonly businessName: string;
  readonly location?: string;
  readonly contactPhone?: string;
  readonly contactEmail?: string;
  readonly farmSize?: number;
  readonly farmType?: string;
  readonly organicCertified?: boolean;
  readonly certifications?: string[];
  readonly irrigationType?: string;
  readonly soilType?: string;
}
