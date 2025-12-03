import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type QuestionnaireTemplateDocument = QuestionnaireTemplate & Document;

export type QuestionnaireQuestion = {
  category: string;
  domain: string;
  questionId: string;
  question: string;
  questionWeight: number;
};

@Schema({ timestamps: true })
export class QuestionnaireTemplate {
  @Prop({ required: true })
  questionnaireName: string;

  @Prop({ required: true, unique: true })
  questionnaireId: string;

  @Prop({
    type: [
      {
        category: { type: String, required: true, trim: true },
        domain: { type: String, required: true, trim: true },
        questionId: { type: String, required: true, trim: true },
        question: { type: String, required: true, trim: true },
        questionWeight: { type: Number, required: true, min: 1, max: 3 },
      },
    ],
    default: [],
  })
  questionnaires: QuestionnaireQuestion[];
}

export const QuestionnaireTemplateSchema =
  SchemaFactory.createForClass(QuestionnaireTemplate);
