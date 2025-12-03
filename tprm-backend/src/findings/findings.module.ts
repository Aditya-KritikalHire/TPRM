import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { FindingsService } from './findings.service';
import { FindingsController } from './findings.controller';
import { Finding, FindingSchema } from './schemas/finding.schema';
import { ActionItem, ActionItemSchema } from './schemas/action-item.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Finding.name, schema: FindingSchema },
      { name: ActionItem.name, schema: ActionItemSchema },
    ]),
  ],
  providers: [FindingsService],
  controllers: [FindingsController],
})
export class FindingsModule {}
