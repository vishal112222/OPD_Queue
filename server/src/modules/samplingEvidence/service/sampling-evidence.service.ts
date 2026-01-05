import {
  Injectable,
  Inject,
  NotFoundException,
  BadRequestException,
} from "@nestjs/common";
import { BaseService } from "src/core/service/base.service";
import { InjectConnection } from "@nestjs/mongoose";
import { Connection } from "mongoose";
import { Transactional } from "src/core/decorators/transaction-decorator";
import { DATABASE_CONSTANTS } from "src/core/database/constant";
import { SamplingEvidenceDAO } from "../dao/sampling-evidence.dao";
import { SamplingEvidenceDTO } from "../dtos/sampling-evidence.dto";

@Injectable()
export class SamplingEvidenceService extends BaseService {
  constructor(
    @InjectConnection() connection: Connection,
    @Inject(DATABASE_CONSTANTS.SAMPLING_EVIDENCE_DAO)
    private readonly samplingEvidenceDAO: SamplingEvidenceDAO
  ) {
    super(connection);
  }

  // CREATE/UPDATE OPERATION (Upsert)
  @Transactional()
  async upsertSamplingEvidence(
    dto: SamplingEvidenceDTO
  ): Promise<{ message: string; data: SamplingEvidenceDTO }> {
    try {
      if (!dto.projectId) {
        throw new BadRequestException("projectId is required");
      }

      const existing = await this.samplingEvidenceDAO.findByProjectId(
        dto.projectId
      );

      if (existing) {
        // Update existing
        const updated = await this.samplingEvidenceDAO.update(
          existing.id,
          dto
        );
        return {
          message: "Sampling evidence updated successfully",
          data: updated,
        };
      } else {
        // Create new
        const created = await this.samplingEvidenceDAO.create(dto);
        return {
          message: "Sampling evidence created successfully",
          data: created,
        };
      }
    } catch (error) {
      if (
        error instanceof NotFoundException ||
        error instanceof BadRequestException
      ) {
        throw error;
      }
      throw new BadRequestException(
        `Failed to upsert sampling evidence: ${error.message}`
      );
    }
  }

  // UPDATE OPERATION
  @Transactional()
  async updateSamplingEvidence(
    id: string,
    dto: Partial<SamplingEvidenceDTO>
  ): Promise<{ message: string; data: SamplingEvidenceDTO }> {
    try {
      const existing = await this.samplingEvidenceDAO.findById(id);

      if (!existing) {
        throw new NotFoundException("Sampling evidence not found");
      }

      const updated = await this.samplingEvidenceDAO.update(id, dto);
      return {
        message: "Sampling evidence updated successfully",
        data: updated,
      };
    } catch (error) {
      if (
        error instanceof NotFoundException ||
        error instanceof BadRequestException
      ) {
        throw error;
      }
      throw new BadRequestException(
        `Failed to update sampling evidence: ${error.message}`
      );
    }
  }

  // READ OPERATIONS
  async getSamplingEvidenceById(id: string): Promise<SamplingEvidenceDTO> {
    try {
      const evidence = await this.samplingEvidenceDAO.findById(id);
      if (!evidence) {
        throw new NotFoundException("Sampling evidence not found");
      }
      return evidence;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(
        `Failed to get sampling evidence: ${error.message}`
      );
    }
  }

  async getSamplingEvidenceByProjectId(
    projectId: string
  ): Promise<SamplingEvidenceDTO | null> {
    try {
      const evidence: SamplingEvidenceDTO | null = await this.samplingEvidenceDAO.findDTOByProjectId(
        projectId
      );
      return evidence;
    } catch (error) {
      throw new BadRequestException(
        `Failed to get sampling evidence by project: ${error.message}`
      );
    }
  }

  // DELETE OPERATION
  @Transactional()
  async deleteSamplingEvidence(id: string): Promise<{ message: string }> {
    try {
      const existing = await this.samplingEvidenceDAO.findById(id);

      if (!existing) {
        throw new NotFoundException("Sampling evidence not found");
      }

      await this.samplingEvidenceDAO.delete(id);

      return {
        message: "Sampling evidence deleted successfully",
      };
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(
        `Failed to delete sampling evidence: ${error.message}`
      );
    }
  }
}

