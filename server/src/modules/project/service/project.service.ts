import { Injectable, Inject } from "@nestjs/common";
import { BaseService } from "src/core/service/base.service";
import { InjectConnection } from "@nestjs/mongoose";
import { Connection } from "mongoose";
import { Transactional } from "src/core/decorators/transaction-decorator";
import { ProjectDTO } from "../dtos/project.dto";
import { AuthenticatedRequest } from "src/modules/user/customTypes";
import { DATABASE_CONSTANTS } from "src/core/database/constant";
import { ProjectDAO } from "../dao/Project.dao";
import { UserStatus } from "src/modules/authentication/Constant";
import { updateProjectDto } from "../dtos/updateProject.dto";
import { UploadDocumentDTO } from "../dtos/uploadDocuments.dto";


@Injectable()
export class ProjectService extends BaseService {
  constructor(
    @InjectConnection() connection: Connection,
    @Inject(DATABASE_CONSTANTS.PROJECT_DAO) private readonly projectDao: ProjectDAO,
  ) {
    super(connection);
  }

  @Transactional()
  async createProject(projectData: ProjectDTO,request: AuthenticatedRequest): Promise<ProjectDTO> {
  if(!projectData.status)
  {
    projectData.status = UserStatus.Active;
  }
  projectData.tenantId = request.user.sub;
  return this.projectDao.create(projectData);
  }

  async updateProject(id: string,projectData: updateProjectDto) {
  return await this.projectDao.update(id, projectData);
  }

  @Transactional()
  async deleteProject(id: string): Promise<{ success: boolean; message: string }> {
    const deleted: ProjectDTO = await this.projectDao.update(id, {status: UserStatus.InActive} )

    if (deleted) {
      return {
        success: true,
        message: "User deleted successfully.",
      };
    }
  }

  async allProject(): Promise<ProjectDTO[]>
  {
    return await this.projectDao.findAll();
  }

  async deleteUserFromProject(projectId: string, userId: string) : Promise<{ success: boolean; message: string }>
  {
    const deleted: ProjectDTO = await this.projectDao.update(projectId, {assignedUsers: [userId]} )

    if (deleted) {
      return {
        success: true,
        message: "User removed from the project successfully.",
      };
    }
  }

  async addUserToProject(projectId: string, userId: string) : Promise<{ success: boolean; message: string }>
  {
    const added: ProjectDTO = await this.projectDao.update(projectId, {assignedUsers: [userId]} )

    if (added) {
      return {
        success: true,
        message: "User assigned to the project successfully.",
      };
    }
  }

  async uploadDocuments(projectId: string ,ProjectDTO: UploadDocumentDTO)
  {
    const response =  await this.projectDao.update(projectId,ProjectDTO)
    if(response){
      return {
        success: true,
        message: "Document Uploaded successfully.",
      };
    }
    
  }

  async getDocuments(projectId:string)
  {
    return this.projectDao.findById(projectId);
  }

}
