import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { TenantDAO } from "src/core/dao/base-tenant.dao";
import { Audit } from "../model/audit.model";
import { AuditDTO } from "../dtos/audit.dto";
import { IAuditDAO } from "./audit-dao.interface";

@Injectable()
export class AuditDAO extends TenantDAO<Audit, AuditDTO> implements IAuditDAO {
  constructor(
    @InjectModel(Audit.name) private readonly AuditModel: Model<Audit>
  ) {
    super(AuditModel, AuditDTO);
  }

  protected modelToDTO(model: Audit | null): AuditDTO | null {
    if (!model) return null;
  
    const auditDTO = new AuditDTO();
    auditDTO.department = model.department;
    auditDTO.deviceRefName = model.deviceRefName;
    auditDTO.deviceType = model.deviceType;
    auditDTO.id = model._id.toString();
    auditDTO.ipAddress = model.ipAddress
    auditDTO.createdBy = model.createdBy;
    auditDTO.primaryAEStakeholder = model.primaryAEStakeholder;
    auditDTO.questionair = model.questionnaire;
    auditDTO.__v = model.__v;
    auditDTO.projectId = model.projectId
    return auditDTO;
  }
  
  protected modelToDTOArray(models: Audit[]): AuditDTO[] {
    return models.map(model => this.modelToDTO(model)!);
  }
  
  protected dtoToModel(dto: Partial<AuditDTO>): Partial<Audit> {
    if (!dto) return {};
  
    const auditModel: Partial<Audit> = {};
  
    if (dto.department !== undefined) auditModel.department = dto.department;
    if (dto.deviceRefName !== undefined) auditModel.deviceRefName = dto.deviceRefName;
    if (dto.deviceType !== undefined) auditModel.deviceType = dto.deviceType;
    if (dto.questionair !== undefined) auditModel.questionnaire = dto.questionair;
    if (dto.primaryAEStakeholder !== undefined) {
      auditModel.primaryAEStakeholder = dto.primaryAEStakeholder;
    }
    if (dto.ipAddress !== undefined) auditModel.ipAddress = dto.ipAddress;
    if (dto.projectId !== undefined) auditModel.projectId = dto.projectId;
    return auditModel;
  }

  protected isTenantEntity(): boolean {
    return true;
  }
  
  protected isSharedEntity(): boolean{
    return false;
  }
  
  protected isSystemEntity(): boolean {
    return false;
  }

}

