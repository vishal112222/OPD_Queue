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
  return this.projectDao.create(projectData);
}



  
}
