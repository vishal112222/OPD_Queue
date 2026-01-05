import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from "@nestjs/common";
import { JwtAuthGuard } from "src/core/guards/jwt-auth.guard";
import { PermissionsGuard } from "src/core/guards/permissions.guards";
import { SamplingEvidenceService } from "../service/sampling-evidence.service";
import { SamplingEvidenceDTO } from "../dtos/sampling-evidence.dto";

@Controller("sampling-evidence")
export class SamplingEvidenceController {
  constructor(
    private readonly samplingEvidenceService: SamplingEvidenceService
  ) {}

  // CREATE/UPDATE OPERATION (Upsert)
  @Post("upsert")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async upsertSamplingEvidence(
    @Body() dto: SamplingEvidenceDTO
  ): Promise<{ message: string; data: SamplingEvidenceDTO }> {
    return await this.samplingEvidenceService.upsertSamplingEvidence(dto);
  }

  // UPDATE OPERATION
  @Patch(":id")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async updateSamplingEvidence(
    @Param("id") id: string,
    @Body() dto: Partial<SamplingEvidenceDTO>
  ): Promise<{ message: string; data: SamplingEvidenceDTO }> {
    return await this.samplingEvidenceService.updateSamplingEvidence(id, dto);
  }

  // READ OPERATIONS
  @Get(":id")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async getSamplingEvidenceById(
    @Param("id") id: string
  ): Promise<SamplingEvidenceDTO> {
    return await this.samplingEvidenceService.getSamplingEvidenceById(id);
  }

  @Get("project/:projectId")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async getSamplingEvidenceByProjectId(
    @Param("projectId") projectId: string
  ): Promise<SamplingEvidenceDTO | null> {
    return await this.samplingEvidenceService.getSamplingEvidenceByProjectId(
      projectId
    );
  }

  // DELETE OPERATION
  @Delete(":id")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async deleteSamplingEvidence(
    @Param("id") id: string
  ): Promise<{ message: string }> {
    return await this.samplingEvidenceService.deleteSamplingEvidence(id);
  }
}

