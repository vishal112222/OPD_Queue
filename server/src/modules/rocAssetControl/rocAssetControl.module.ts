import { forwardRef, Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { DATABASE_CONSTANTS } from "src/core/database/constant";
import { RocAssetControlService } from "./service/rocAssetControl.service";
import { RocAssetControlDAO } from "./dao/rocAssetControl.DAO";
import { RocAssetControl, RocAssetControlSchema } from "./model/rocAssetControl.model";
import { RocAssetControlController } from "./controllers/rocAssetControl.controller";
import { AssessmentTaskService } from "../assessmentTask/service/assessmentTask.service";
import { AssessmentTaskModule } from "../assessmentTask/assessmentTask.module";
import { HttpModule } from "@nestjs/axios";
import { QuestionnaireModule } from "../questionaire/questionnaire.module";
import { AuthModule } from "../authentication/AuthModule";
import { RocAssetControlQstnModule } from "../rocAssetControlQstn/rocAssetControlQstn.module";
import { EmailModule } from "../email/mail.module";
import { SystemTemplateModule } from "../systemtemplate/systemTemplate.module";
import { ProjectModule } from "../project/project.module";
import { UserModule } from "../user/user.module";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: RocAssetControl.name, schema: RocAssetControlSchema }]),
    HttpModule,
    forwardRef(() => AssessmentTaskModule),
    QuestionnaireModule,
    forwardRef(() => AuthModule),
    forwardRef(() => ProjectModule),
    RocAssetControlQstnModule,
    EmailModule,
    SystemTemplateModule,
    UserModule
  ],
  controllers: [RocAssetControlController],
  providers: [
    {
    provide: DATABASE_CONSTANTS.RocAssetControl_DAO,
    useClass: RocAssetControlDAO,
    },
    RocAssetControlService
    
  ],
  exports: [RocAssetControlService],
})
export class RocAssetControlModule {}
