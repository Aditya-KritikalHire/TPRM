export class ReviewResponseDto {
  responseId: string;
  score: number;
  internalComment?: string;
}

export class ReviewAssessmentDto {
  responses: ReviewResponseDto[];

  // overall score + final rating to set on Assessment
  overallScore: number;
  finalRiskRating: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}
