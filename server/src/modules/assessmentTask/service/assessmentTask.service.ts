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
import { userResponseDto } from "src/modules/project/dtos/updateProject.dto";
import { QuestionnaireDto } from "src/modules/questionaire/dto/questionnaire.dto";

@Injectable()
export class AssessmentTaskService extends BaseService {
  constructor(
    @InjectConnection() connection: Connection,
    @Inject(DATABASE_CONSTANTS.AUDIT_DAO)
    private readonly AssessmentTaskDAO: AssessmentTaskDAO,
    private readonly questionairService: QuestionnaireService,
    private readonly projectService: ProjectService
  ) {
    super(connection);
  }

  @Transactional()
  async createAssesment(auditData: AssessmentTaskDTO) {
    const questionair = await this.questionairService.getQuestionnaireById(auditData.questionnaireId);
    if(questionair)
    {
      auditData.questionair = questionair;
    }

    const response = await this.AssessmentTaskDAO.create(auditData);
    const  projectDetails = await this.projectService.getProjectById(auditData.projectId);
    const deviceObj = {
      deviceRefName: response.deviceRefName,
      deviceType:response.deviceType,
      questionnaireId: auditData.questionnaireId,
      department:response.department,
      primaryAEStakeholderId: auditData.primaryAEStakeholderId,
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

  async allAssesment(id: string): Promise<AssessmentTaskDTO[]>
  {
    const filter = {
      projectId: id
    }
    return await this.AssessmentTaskDAO.find(filter)
  }

  async allAssesmentbyAEStakeholder(projectId:string,primaryAEStakeholderId:string){
    const filter = {
      projectId,
      primaryAEStakeholderId
    }
    return await this.AssessmentTaskDAO.find(filter)
  }

  async userResponse(updateDto: userResponseDto): Promise<AssessmentTaskDTO> {
      const { questionId, choiceValue } = updateDto;
      const project = await this.AssessmentTaskDAO.findOne({ 'questionnaire.questions._id': questionId });
  
      if (!project) {
        throw new Error('Project not found');
      }
    
      const currentScopingQSTRNR = (project.questionair || {}) as QuestionnaireDto;
      const questions = currentScopingQSTRNR.questions || [];
    
     const updatedQuestions = questions.map(question => {
    if (question._id === questionId) {
      const isArray = Array.isArray(choiceValue);
  
      switch (question.type) {
        case 'short_text':
        case 'long_text':
          return {
            ...question,
            userResponse: isArray ? choiceValue[0] : choiceValue, 
          };
  
        case 'single_choice':
          return {
            ...question,
            userResponse: isArray ? choiceValue[0] : choiceValue, 
          };
  
        case 'multiple_choice':
          return {
            ...question,
            userResponse: isArray ? choiceValue : [choiceValue], 
          };
  
        default:
          return question;
      }
    }
    return question;
  });
  
  return await this.AssessmentTaskDAO.update(project.id, {
    questionair: {
      ...currentScopingQSTRNR,
      questions: updatedQuestions
    }
  });
    }
}
