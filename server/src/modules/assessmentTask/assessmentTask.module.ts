import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { DATABASE_CONSTANTS } from "src/core/database/constant";
import { QuestionnaireModule } from "../questionaire/questionnaire.module";
import { ProjectModule } from "../project/project.module";
import { AssessmentTask, AssessmentTaskSchema } from "./model/assessmentTask.model";
import { AssessmentTaskController } from "./controllers/assessmentTask.controller";
import { AssessmentTaskDAO } from "./dao/assessmentTask.dao";
import { AssessmentTaskService } from "./service/assessmentTask.service";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: AssessmentTask.name, schema: AssessmentTaskSchema }]),
    QuestionnaireModule,
    ProjectModule
  ],
  controllers: [AssessmentTaskController],
  providers: [
    {
    provide: DATABASE_CONSTANTS.AUDIT_DAO,
    useClass: AssessmentTaskDAO,
    },
    AssessmentTaskService,
  ],
  exports: [AssessmentTaskService],
})
export class AssessmentTaskModule {}
