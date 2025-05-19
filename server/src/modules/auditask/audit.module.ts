import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { RoleService } from "src/core/service/role.service";
import { AuditService } from "./service/audit.service";
import { Audit, AuditSchema } from "./model/audit.model";
import { AuditController } from "./controllers/audittask.controller";
import { DATABASE_CONSTANTS } from "src/core/database/constant";
import { AuditDAO } from "./dao/Audit.dao";
import { QuestionnaireModule } from "../questionaire/questionnaire.module";
import { ProjectModule } from "../project/project.module";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Audit.name, schema: AuditSchema }]),
    QuestionnaireModule,
    ProjectModule
  ],
  controllers: [AuditController],
  providers: [
    {
    provide: DATABASE_CONSTANTS.AUDIT_DAO,
    useClass: AuditDAO,
    },
    AuditService,
  ],
  exports: [AuditService],
})
export class AuditModule {}
