import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Project } from "../model/project.model";
import { IProjectDAO } from "./project-dao.interface";
import { ProjectDTO } from "../dtos/project.dto";
import { TenantDAO } from "src/core/dao/base-tenant.dao";
import { adminProjectResponse } from "../dtos/adminProjectResponse.dto";
import {
  QueryOptions,
} from "src/core/database/query-options.interface";
import { device } from "../dtos/device.dto";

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

async findAllForAdmin(filter: any, options: QueryOptions): Promise<adminProjectResponse[]> {
  // Define the specific fields needed for admin response
  const adminSelectFields = [
    'projectName',
    'description', 
    'status',
    'assignedTo',
    'auditEntity',
    'client',
    'currentAuditStage',
    'startDate',
    'endDate',
    'scopingQSTRNR',
    'clientInfo',
    '_id',
    'tenantId',
    'createDtTime',
    'updateDtTime'
  ];

  const mergedOptions: QueryOptions = {
    ...options,
    select: adminSelectFields
  };

  // Use find method with filter and options separately (like the working client example)
  const projects = await this.find(filter, mergedOptions);

  // Transform to admin response format
  return this.modelToDTOArrayForAdmin(projects);
}

  /**
   * Fetch paginated, filtered, and searched devices for a project
   */
  async getPaginatedDevices(
    projectId: string,
    options: {
      page?: number;
      limit?: number;
      search?: string;
      deviceType?: string;
      selectedCategory?: string;
      selectedQuestionnaire?: string;
      selectedReference?: string;
      selectedAssessor?: string;
      selectedDate?: string;
      department?: string;
      sort?: Record<string, 1 | -1>;
    }
  ): Promise<{
    devices: any[];
    currentPage: number;
    totalPages: number;
    totalCount: number;
  }> {
    const {
      page = 1,
      limit = 10,
      search = "",
      deviceType,
      selectedCategory,
      selectedQuestionnaire,
      selectedReference,
      selectedAssessor,
      selectedDate,
      department,
      sort = { createDtTime: -1 }, // default sort
    } = options;

    // 🔢 Ensure page & limit are treated as numbers (query params come as strings)
    const pageNum = Number(page) || 1;
    const limitNum = Number(limit) || 10;

    const project = await this.model.findById(projectId).lean();

  if (!project || !Array.isArray(project.device)) {
    return { devices: [], currentPage: 1, totalPages: 0, totalCount: 0 };
  }

  let filtered = [...project.device]; // clone array

  // Filter by deviceType
  if (deviceType && deviceType !== "All") {
    filtered = filtered.filter((d: any) => d.deviceType === deviceType);
  }

  // Filter by department
  if (department) {
    filtered = filtered.filter((d: any) => d.department === department);
  }

  //filter by selectedquestionniare
  if(selectedQuestionnaire){
    filtered = filtered.filter((d:any) => d.questionnaireTitle === selectedQuestionnaire);
  }
 //filter by selectedCategory
    if(selectedCategory){
    filtered = filtered.filter((d:any) => d.deviceType === selectedCategory);
  }
    if(selectedReference){
    filtered = filtered.filter((d:any) => d.deviceRefName === selectedReference);
  }
    if(selectedAssessor){
    filtered = filtered.filter((d:any) => d.assessorName === selectedAssessor);
  }
    if(selectedDate){
    filtered = filtered.filter((d:any) => d.questionnaireSent === selectedDate);
  }


    // Global search
    if (search) {
      const s = search.toLowerCase();
      filtered = filtered.filter((d: any) =>
        (d.deviceRefName && d.deviceRefName.toLowerCase().includes(s)) ||
        (d.deviceType && d.deviceType.toLowerCase().includes(s)) ||
        (d.department && d.department.toLowerCase().includes(s))
      );
    }

    // ✅ APPLY SORTING
    const sortKeys = Object.keys(sort);
    if (sortKeys.length > 0) {
      filtered.sort((a: any, b: any) => {
        for (const key of sortKeys) {
          const direction = sort[key]; // 1 or -1

          // Handle nested fields: "assignedTo.name"
          const valueA = key.includes(".")
            ? key.split(".").reduce((obj, k) => obj?.[k], a)
            : a[key];

          const valueB = key.includes(".")
            ? key.split(".").reduce((obj, k) => obj?.[k], b)
            : b[key];

          if (valueA == null && valueB == null) continue;
          if (valueA == null) return 1 * direction;
          if (valueB == null) return -1 * direction;

          if (valueA < valueB) return -1 * direction;
          if (valueA > valueB) return 1 * direction;
        }
        return 0; // equal
      });
    }

    // Show latest-added items first when no createdAt is available:
    // reverse the in-memory list before applying pagination.
    const ordered = filtered.slice().reverse();

    // Now pagination on the reversed list
    const totalCount = ordered.length;
    const totalPages = Math.ceil(totalCount / limitNum) || 1;
    const start = (pageNum - 1) * limitNum;
    const end = start + limitNum;

    const devices = ordered.slice(start, end);

    return { devices, currentPage: pageNum, totalPages, totalCount };
  }


  /**
   * Delete a device from a project by projectId and deviceRefName
   */
  async deleteDeviceFromProject(projectId: string, deviceRefName: string): Promise<device[] | false> {
    const project = await this.model.findById(projectId);
    if (!project || !Array.isArray(project.device)) {
      return false;
    }
    const originalLength = project.device.length;
    project.device = project.device.filter((d: any) => d.deviceRefName !== deviceRefName);
    if (project.device.length === originalLength) {
      // No device was removed
      return false;
    }
    await project.save();
    return project.device;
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
    projectDTO.scopeDocStatus = model.scopeDocStatus;
    projectDTO.rocStatus = model.rocStatus;
    projectDTO.createdByName = model.createdByName;
    projectDTO.createdByEmail = model.createdByEmail;
    projectDTO.ScopeDocument = model.ScopeDocument;
    projectDTO.chatTranscripts = model.chatTranscripts;
    projectDTO.scopeDocStatus = model.scopeDocStatus;
    return projectDTO;
  }
  
  protected modelToDTOArray(models: Project[]): ProjectDTO[] {
    return models.map(model => this.modelToDTO(model)!);
  }

  private modelToDTOArrayForAdmin(projectDTOs: ProjectDTO[]): adminProjectResponse[] {
    return projectDTOs.map(dto => this.modelToDTOForAdmin(dto));
  }

  private modelToDTOForAdmin(projectDTO: ProjectDTO): adminProjectResponse {
    const adminResponse = new adminProjectResponse();
    
    // Map basic fields
    adminResponse.projectId = projectDTO.id || projectDTO._id?.toString();
    adminResponse.projectName = projectDTO.projectName;
    adminResponse.description = projectDTO.description;
    adminResponse.status = projectDTO.status;
    adminResponse.currentAuditStage = projectDTO.currentAuditStage;
    adminResponse.startDate = projectDTO.startDate;
    adminResponse.endDate = projectDTO.endDate;
    adminResponse.auditEntity = projectDTO.auditEntity;
    adminResponse.assignedTo = projectDTO.assignedTo;
    adminResponse.clientInfo = projectDTO.clientInfo;

    // Handle client field (adjust based on your clientInfo structure)
    adminResponse.client = this.extractClientName(projectDTO.clientInfo);

    // Extract only titles from scopingQSTRNR array
    adminResponse.scopingQSTRNR = this.extractScopingTitles(projectDTO.scopingQSTRNRData);

    // Map base DTO fields
    adminResponse._id = projectDTO._id;
    adminResponse.createDtTime = projectDTO.createDtTime;
    adminResponse.updateDtTime = projectDTO.updateDtTime;

    return adminResponse;
  }

  private extractClientName(clientInfo: any): string {
    if (!clientInfo) return '';
    
    // Adjust this logic based on your clientInfo structure
    if (typeof clientInfo === 'string') return clientInfo;
    if (clientInfo.name) return clientInfo.name;
    if (clientInfo.clientName) return clientInfo.clientName;
    
    return JSON.stringify(clientInfo); // fallback
  }

  // Helper method to extract scoping titles
  private extractScopingTitles(scopingData: any[]): string[] {
    if (!scopingData || !Array.isArray(scopingData)) return [];
    
    return scopingData
      .map(item => item?.id)
      .filter(title => title && typeof title === 'string');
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
    if(dto.chatTranscripts !== undefined){
      projectModel.chatTranscripts = dto.chatTranscripts;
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
    if (dto.scopeDocStatus !== undefined) projectModel.scopeDocStatus = dto.scopeDocStatus;
    if (dto.rocStatus !== undefined) projectModel.rocStatus = dto.rocStatus;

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

