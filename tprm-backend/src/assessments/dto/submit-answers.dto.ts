export class SingleAnswerDto {
  responseId: string;
  answerText: string;
  evidenceUrl?: string | null;
}

export class SubmitAnswersDto {
  responses: SingleAnswerDto[];
}
