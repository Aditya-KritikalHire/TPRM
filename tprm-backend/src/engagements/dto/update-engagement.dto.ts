export class UpdateEngagementDto {
  name?: string;
  scope?: string;
  security?: string;
  data?: string;
  inherentRiskLevel?: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  inherentRiskScore?: number;
  status?: 'ACTIVE' | 'INACTIVE';
}
