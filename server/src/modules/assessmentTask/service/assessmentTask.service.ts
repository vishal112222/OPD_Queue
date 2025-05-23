import { Injectable, Inject } from "@nestjs/common";
import { BaseService } from "src/core/service/base.service";
import { InjectConnection } from "@nestjs/mongoose";
import { Connection } from "mongoose";
import { Transactional } from "src/core/decorators/transaction-decorator";
import { DATABASE_CONSTANTS } from "src/core/database/constant";
import {
  DEFAULT_QUERY_OPTIONS,
  QueryOptions,
} from "src/core/database/query-options.interface";
import { QuestionnaireService } from "src/modules/questionaire/services/questionnaire.service";
import { ProjectService } from "src/modules/project/service/project.service";
import { AssessmentTaskDAO } from "../dao/assessmentTask.dao";
import { AssessmentTaskDTO } from "../dtos/assessmentTask.dto";

@Injectable()
export class AssessmentTaskService extends BaseService {
  constructor(
    @InjectConnection() connection: Connection,
    @Inject(DATABASE_CONSTANTS.AUDIT_DAO)
    private readonly auditDao: AssessmentTaskDAO,
    private readonly questionairService: QuestionnaireService,
    private readonly projectService: ProjectService
  ) {
    super(connection);
  }

  @Transactional()
  async createAudit(auditData: AssessmentTaskDTO) {
    const questionair = await this.questionairService.getQuestionnaireById(auditData.questionnaireId);
    if(questionair)
    {
      auditData.questionair = questionair;
    }

    const response = await this.auditDao.create(auditData);
    const  projectDetails = await this.projectService.getProjectById(auditData.projectId);
    const deviceObj = {
      deviceRefName: response.deviceRefName,
      deviceType:response.deviceType,
      questionnaireId: auditData.questionnaireId,
      department:response.department,
      primaryAEStakeholderId: auditData.primaryAEStakeholder,
      ipAddress: response.ipAddress,
      id: response.id
    }
    projectDetails.device = [...(projectDetails.device || []), deviceObj];
    await this.projectService.updateProjectDevice(auditData.projectId,projectDetails)
    if (response) {
      return {
        message: "Audit Created successfully",
        auditId: response.id,
      };
    }
  }

  async allProject(options: QueryOptions): Promise<{
    projects: AssessmentTaskDTO[];
  }> {
    const isPaginated = options.limit !== undefined || options.page !== undefined;
  
    const limit = options.limit ?? DEFAULT_QUERY_OPTIONS.limit!;
    const page = options.page ?? 1;
    const skip = options.skip ?? ((page - 1) * limit);
  
    const mergedOptions: QueryOptions = {
      ...DEFAULT_QUERY_OPTIONS,
      ...options,
      limit: isPaginated ? limit : undefined,
      skip: isPaginated ? skip : undefined,
    };
  
    const [projects, totalCount] = await Promise.all([
      this.auditDao.findAll(mergedOptions),
      this.auditDao.count({
        ...options,
        limit: undefined,
        skip: undefined,
        page: undefined,
      }),
    ]);
  
    if (!isPaginated) {
      return { projects };
    }
  
    const totalPages = Math.ceil(totalCount / limit);
  
    return {
      projects
    };
  }

  async allAudit(id: string): Promise<AssessmentTaskDTO[]>
  {
    const filter = {
      projectId: id
    }
    return await this.auditDao.find(filter)
  }
}
