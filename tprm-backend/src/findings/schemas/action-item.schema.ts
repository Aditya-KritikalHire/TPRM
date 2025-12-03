import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ActionItemDocument = ActionItem & Document;

@Schema({ timestamps: true })
export class ActionItem {
  @Prop({ type: Types.ObjectId, ref: 'Finding', required: true })
  findingId: Types.ObjectId;

  @Prop({ required: true })
  title: string;

  @Prop()
  description?: string;

  @Prop({ required: true })
  ownerUserId: string;

  @Prop({ type: Date })
  dueDate: Date;

  @Prop({ enum: ['OPEN', 'IN_PROGRESS', 'DONE'], default: 'OPEN' })
  status: string;
}

export const ActionItemSchema = SchemaFactory.createForClass(ActionItem);
