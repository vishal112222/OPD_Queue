import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { SamplingEvidenceService } from "./service/sampling-evidence.service";
import { SamplingEvidenceController } from "./controllers/sampling-evidence.controller";
import { SamplingEvidenceDAO } from "./dao/sampling-evidence.dao";
import { DATABASE_CONSTANTS } from "src/core/database/constant";
import {
  SamplingEvidenceSchema,
  SamplingEvidence,
} from "./model/sampling-evidence.model";
import { AuthModule } from "../authentication/AuthModule";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: SamplingEvidence.name, schema: SamplingEvidenceSchema },
    ]),
    AuthModule,
  ],
  controllers: [SamplingEvidenceController],
  providers: [
    {
      provide: DATABASE_CONSTANTS.SAMPLING_EVIDENCE_DAO,
      useClass: SamplingEvidenceDAO,
    },
    SamplingEvidenceService,
  ],
  exports: [SamplingEvidenceService],
})
export class SamplingEvidenceModule {}

