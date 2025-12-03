import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { QuestionnairesController } from './questionnaires.controller';
import { QuestionnairesService } from './questionnaires.service';
import {
  QuestionnaireTemplate,
  QuestionnaireTemplateSchema,
} from './schemas/questionnaire-template.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: QuestionnaireTemplate.name, schema: QuestionnaireTemplateSchema },
    ]),
  ],
  controllers: [QuestionnairesController],
  providers: [QuestionnairesService],
  exports: [QuestionnairesService],
})
export class QuestionnairesModule {}
