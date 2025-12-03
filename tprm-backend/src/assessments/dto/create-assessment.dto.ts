// src/assessments/dto/create-assessment.dto.ts
export class CreateAssessmentDto {
  vendorId: string;
  engagementId: string;
  scheduleId: string;
  questionnaireTemplateId?: string;
}
