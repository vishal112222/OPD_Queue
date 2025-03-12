import { Injectable, Logger } from "@nestjs/common";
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
    super(ProjectModel);
  }

  async findByEmail(email: string): Promise<Project | null> {
    return this.model.findOne({ email }).exec();
  }

  protected modelToDTO(model: Project | null): ProjectDTO | null {
    if (!model) return null;
  
    const projectDTO = new ProjectDTO();
    projectDTO.name = model.name;
    projectDTO.description = model.description;
    projectDTO.startDate = model.startDate;
    projectDTO.endDate = model.endDate;
    projectDTO.assignedUsers = model.assignedUsers.map(user => user.toString());
    projectDTO.createdBy = model.createdBy;
    projectDTO.status = model.status;
    projectDTO.tenantId = model.tenantId;
    projectDTO.__v = model.__v;
  
    return projectDTO;
  }
  
  protected modelToDTOArray(models: Project[]): ProjectDTO[] {
    return models.map(model => this.modelToDTO(model)!);
  }
  
  protected dtoToModel(dto: Partial<ProjectDTO>): Partial<Project> {
    if (!dto) return {};
  
    const projectModel: Partial<Project> = {};
  
    if (dto.name !== undefined) projectModel.name = dto.name;
    if (dto.description !== undefined) projectModel.description = dto.description;
    if (dto.startDate !== undefined) projectModel.startDate = new Date(dto.startDate);
    if (dto.endDate !== undefined) projectModel.endDate = new Date(dto.endDate);
    if (dto.assignedUsers !== undefined) {
      projectModel.assignedUsers = dto.assignedUsers.map(user => user);
    }
    if (dto.createdBy !== undefined) projectModel.createdBy = dto.createdBy;
    if (dto.status !== undefined) projectModel.status = dto.status;
    if (dto.tenantId !== undefined) projectModel.tenantId = dto.tenantId;
  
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

