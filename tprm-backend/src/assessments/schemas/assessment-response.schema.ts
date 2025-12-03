import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type AssessmentResponseDocument = AssessmentResponse & Document;

@Schema({ timestamps: true })
export class AssessmentResponse {
  @Prop({ type: Types.ObjectId, ref: 'Assessment', required: true })
  assessmentId: Types.ObjectId;

  @Prop({ required: true })
  questionId: string;

  @Prop()
  questionText: string;

  @Prop()
  answerText?: string;

  @Prop()
  evidenceUrl?: string;

  @Prop({ type: Number, default: 0 })
  score: number;

  @Prop()
  internalComment?: string;

  @Prop({ type: Number, default: 1, min: 1, max: 3 })
  questionWeight?: number;
}

export const AssessmentResponseSchema =
  SchemaFactory.createForClass(AssessmentResponse);
