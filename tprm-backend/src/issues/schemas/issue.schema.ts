import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type IssueDocument = Issue & Document;

@Schema({ timestamps: true })
export class Issue {
  @Prop({ required: true })
  title: string;

  @Prop()
  description?: string;

  @Prop({ enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], default: 'MEDIUM' })
  severity: string;

  @Prop({ enum: ['OPEN', 'IN_PROGRESS', 'CLOSED'], default: 'OPEN' })
  status: string;

  @Prop({ type: Types.ObjectId, ref: 'Vendor' })
  vendorId?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Engagement' })
  engagementId?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Assessment' })
  assessmentId?: Types.ObjectId;

  @Prop()
  owner?: string;

  @Prop()
  category?: string;

  @Prop({ type: Date })
  dueDate?: Date;
}

export const IssueSchema = SchemaFactory.createForClass(Issue);
