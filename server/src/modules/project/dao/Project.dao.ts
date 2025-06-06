import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Project } from "../model/project.model";
import { IProjectDAO } from "./project-dao.interface";
import { ProjectDTO } from "../dtos/project.dto";
import { TenantDAO } from "src/core/dao/base-tenant.dao";

@Injectable()
export class ProjectDAO extends TenantDAO<Project, ProjectDTO> implements IProjectDAO {
  constructor(
    @InjectModel(Project.name) private readonly ProjectModel: Model<Project>
  ) {
    super(ProjectModel, ProjectDTO);
  }

  async findByEmail(email: string): Promise<Project | null> {
    return this.model.findOne({ email }).exec();
  }

  protected modelToDTO(model: Project | null): ProjectDTO | null {
    if (!model) return null;
  
    const projectDTO = new ProjectDTO();
    projectDTO.projectName = model.projectName;
    projectDTO.description = model.description;
    projectDTO.startDate = model.startDate;
    projectDTO.endDate = model.endDate;
    projectDTO.clientInfo = model.client
    projectDTO.createdBy = model.createdBy;
    projectDTO.status = model.status;
    projectDTO.tenantId = model.tenantId;
    projectDTO._id = model.id;
    projectDTO.__v = model.__v;
    projectDTO.auditEntity = model.auditEntity;
    projectDTO.scopingQSTRNRData = model.scopingQSTRNR;
    projectDTO.id = model._id.toString();
    projectDTO.currentAuditStage = model.currentAuditStage;
    projectDTO.clientDBA = model.clientDBA;
    projectDTO.clientWebsiteLink = model.clientWebsiteLink;
    projectDTO.clientPocName = model.clientPocName;
    projectDTO.clientContactNumber = model.clientContactNumber;
    projectDTO.clientEmailAddress = model.clientEmailAddress;
    projectDTO.updateDtTime = model.updateDtTime; 
    projectDTO.createDtTime = model.createDtTime; 
    projectDTO.device = model.device;
    projectDTO.AEStakeholders = model.AEStakeholders;
    projectDTO.assignedTo = model.assignedTo;
    projectDTO.aeInternalAssessors = model.aeInternalAssessors;
    projectDTO.cdeDocs = model.cdeDocs;
    projectDTO.createdByName = model.createdByName;
    projectDTO.createdByEmail = model.createdByEmail;
    projectDTO.ScopeDocument = model.ScopeDocument;
    return projectDTO;
  }
  
  protected modelToDTOArray(models: Project[]): ProjectDTO[] {
    return models.map(model => this.modelToDTO(model)!);
  }
  
  protected dtoToModel(dto: Partial<ProjectDTO>): Partial<Project> {
    if (!dto) return {};
  
    const projectModel: Partial<Project> = {};
  
    if (dto.projectName !== undefined) projectModel.projectName = dto.projectName;
    if (dto.description !== undefined) projectModel.description = dto.description;
    if (dto.startDate !== undefined) projectModel.startDate = new Date(dto.startDate);
    if (dto.endDate !== undefined) projectModel.endDate = new Date(dto.endDate);
    if (dto.clientInfo !== undefined) {
      projectModel.client = dto.clientInfo;
    }
    if (dto.auditEntity !== undefined) {
      projectModel.auditEntity = dto.auditEntity;
    }
  
    if (dto.currentAuditStage !== undefined) projectModel.currentAuditStage = dto.currentAuditStage;
    if (dto.createdBy !== undefined) projectModel.createdBy = dto.createdBy;
    if (dto.status !== undefined) projectModel.status = dto.status;
    if (dto.tenantId !== undefined) projectModel.tenantId = dto.tenantId;
    if (dto.scopingQSTRNRData !== undefined) projectModel.scopingQSTRNR = dto.scopingQSTRNRData;
    

    if (dto.clientDBA !== undefined) projectModel.clientDBA = dto.clientDBA;
    if (dto.clientWebsiteLink !== undefined) projectModel.clientWebsiteLink = dto.clientWebsiteLink;
    if (dto.clientPocName !== undefined) projectModel.clientPocName = dto.clientPocName;
    if (dto.clientContactNumber !== undefined) projectModel.clientContactNumber = dto.clientContactNumber;
    if (dto.clientEmailAddress !== undefined) projectModel.clientEmailAddress = dto.clientEmailAddress;
  if(dto.ScopeDocument !== undefined) projectModel.ScopeDocument = dto.ScopeDocument;
    if (dto.device !== undefined) {
      projectModel.device = dto.device;
    }

    if(dto.AEStakeholders !== undefined){
      projectModel.AEStakeholders = dto.AEStakeholders;
    }

    if(dto.assignedTo !== undefined){
      projectModel.assignedTo = dto.assignedTo;
    }

    if(dto.aeInternalAssessors !== undefined){
      projectModel.aeInternalAssessors = dto.aeInternalAssessors;
    }

    if (dto.cdeDocs !== undefined) projectModel.cdeDocs = dto.cdeDocs;

    if(dto.createdByName !== undefined) projectModel.createdByName = dto.createdByName;
    if(dto.createdByEmail !== undefined) projectModel.createdByEmail = dto.createdByEmail;

    return projectModel;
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

