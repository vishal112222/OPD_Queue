import { Module } from "@nestjs/common";
import { Project, ProjectSchema } from "./model/project.model";
import { MongooseModule } from "@nestjs/mongoose";
import { ProjectService } from "./service/project.service";
import { TenantContextService } from "../../core/tenant/tenant-context.service";
import { AuthModule } from "../authentication/AuthModule";
import { ProjectController } from "./controllers/project.controller";
import { RoleService } from "src/core/service/role.service";
import { DATABASE_CONSTANTS } from "src/core/database/constant";
import { ProjectDAO } from "./dao/Project.dao";
import { RoleDAO } from "src/core/dao/role.dao";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Project.name, schema: ProjectSchema }]),
    AuthModule
  ],
  controllers: [ProjectController],
  providers: [
    {
      provide: DATABASE_CONSTANTS.PROJECT_DAO,
      useClass: ProjectDAO,
    },
    {
      provide: DATABASE_CONSTANTS.ROLE_DAO,
      useClass: RoleDAO,
    },
    ProjectService,
    TenantContextService,
    RoleService
  ],
  exports: [ProjectService],
})
export class ProjectModule {}
