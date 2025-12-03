import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ContractDocument = Contract & Document;

@Schema({ timestamps: true })
export class Contract {
  @Prop({ required: true })
  name: string; // Contract name

  @Prop({
    required: true,
    enum: ['MSA', 'DPA', 'NDA', 'SLA', 'ORDER_FORM', 'OTHER'],
    default: 'OTHER',
  })
  contractType: string; // Contract type

  @Prop({ type: Types.ObjectId, ref: 'Vendor', required: true })
  vendorId: Types.ObjectId; // Primary vendor

  @Prop({ type: Types.ObjectId, ref: 'Engagement', required: true })
  engagementId: Types.ObjectId; // Linked engagement

  @Prop({
    required: true,
    enum: ['DRAFT', 'ACTIVE', 'EXPIRED', 'TERMINATED'],
    default: 'DRAFT',
  })
  status: string; // Contract status

  @Prop()
  agreementSummary?: string; // Short description / key points

  @Prop({ type: Date })
  expiryDate?: Date; // Contract expiration date

  @Prop()
  contractUrl?: string; // URL to contract in DMS / SharePoint / S3

  // If you want multiple attachments (e.g. S3 links)
  @Prop({ type: [String], default: [] })
  attachmentUrls: string[];
}

export const ContractSchema = SchemaFactory.createForClass(Contract);
