import { Module } from "@nestjs/common";
import { DoctorController } from "./controllers/doctor.controller";
import { DoctorService } from "./services/doctor.service";
import { UserModule } from "../user/user.module";
import { AuditModule } from "../audit/audit.module";
import { JwtAuthGuard } from "src/core/guards/jwt-auth.guard";
import { AuthModule } from "../authentication/AuthModule";

@Module({
  imports: [UserModule, AuthModule, AuditModule],
  controllers: [DoctorController],
  providers: [DoctorService, JwtAuthGuard],
  exports: [DoctorService],
})
export class DoctorModule {}
