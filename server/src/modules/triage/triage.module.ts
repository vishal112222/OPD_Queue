import { Module } from "@nestjs/common";
import { TriageController } from "./controllers/triage.controller";
import { TriageService } from "./services/triage.service";

@Module({
  controllers: [TriageController],
  providers: [TriageService],
  exports: [TriageService],
})
export class TriageModule {}
