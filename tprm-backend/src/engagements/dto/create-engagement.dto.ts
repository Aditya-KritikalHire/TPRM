export class CreateEngagementDto {
  vendorId: string;
  name: string;
  scope?: string;
  security?: string;
  data?: string;
  inherentRiskLevel?: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  inherentRiskScore?: number;
}
