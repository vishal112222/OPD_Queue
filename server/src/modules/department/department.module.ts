import { Module } from "@nestjs/common";
import { DepartmentController } from "./controllers/department.controller";
import { DepartmentService } from "./services/department.service";
import { AuditModule } from "../audit/audit.module";
import { JwtModule } from "@nestjs/jwt";
import { AuthModule } from "../authentication/AuthModule";

@Module({
  imports: [AuditModule,AuthModule, JwtModule],
  controllers: [DepartmentController],
  providers: [DepartmentService],
  exports: [DepartmentService],
})
export class DepartmentModule {}
