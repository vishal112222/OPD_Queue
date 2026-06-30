import { Module } from "@nestjs/common";
import { PatientController } from "./controllers/patient.controller";
import { PatientService } from "./services/patient.service";
import { AuditModule } from "../audit/audit.module";
import { TwilioModule } from "../twilio/twilio.module";

@Module({
  imports: [AuditModule, TwilioModule],
  controllers: [PatientController],
  providers: [PatientService],
  exports: [PatientService],
})
export class PatientModule {}
