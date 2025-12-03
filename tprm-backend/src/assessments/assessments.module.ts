import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AssessmentsService } from './assessments.service';
import { AssessmentsController } from './assessments.controller';
import { Assessment, AssessmentSchema } from './schemas/assessment.schema';
import {
  AssessmentResponse,
  AssessmentResponseSchema,
} from './schemas/assessment-response.schema';
import { QuestionnairesModule } from '../questionnaires/questionnaires.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Assessment.name, schema: AssessmentSchema },
      { name: AssessmentResponse.name, schema: AssessmentResponseSchema },
    ]),
    QuestionnairesModule,
  ],
  controllers: [AssessmentsController],
  providers: [AssessmentsService],
  exports: [AssessmentsService], // dY`^ this line is important
})
export class AssessmentsModule {}
