import { QuestionnaireQuestion } from '../schemas/questionnaire-template.schema';

export type CreateQuestionnaireDto = {
  questionnaireName: string;
  questionnaireId: string;
  questionnaires: QuestionnaireQuestion[];
};
