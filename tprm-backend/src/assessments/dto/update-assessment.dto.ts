// src/assessments/dto/update-assessment.dto.ts
export class UpdateAssessmentDto {
  // All optional so you can update partially
  vendorId?: string;
  engagementId?: string;
  scheduleId?: string;

  status?:
    | 'NOT_STARTED'
    | 'IN_PROGRESS'
    | 'SUBMITTED'
    | 'UNDER_REVIEW'
    | 'COMPLETED';

  overallScore?: number;
  finalRiskRating?: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}
