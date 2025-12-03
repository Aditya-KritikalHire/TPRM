export class CreateVendorDto {
  name: string;
  description?: string;
  inherentRiskLevel?: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  inherentRiskScore?: number;
  tier?: 'TIER_1' | 'TIER_2' | 'TIER_3';
  loginEmail?: string;
}
