import { Injectable, Inject } from "@nestjs/common";
import { BaseService } from "src/core/service/base.service";
import { InjectConnection } from "@nestjs/mongoose";
import { Connection } from "mongoose";
import { Transactional } from "src/core/decorators/transaction-decorator";
import { DATABASE_CONSTANTS } from "src/core/database/constant";
import { QuestionnaireService } from "src/modules/questionaire/services/questionnaire.service";
import { ProjectService } from "src/modules/project/service/project.service";
import { AssessmentTaskDAO } from "../dao/assessmentTask.dao";
import { AssessmentTaskDTO } from "../dtos/assessmentTask.dto";
import { userResponseDto } from "src/modules/project/dtos/updateProject.dto";
import { QuestionDto, QuestionnaireDto } from "src/modules/questionaire/dto/questionnaire.dto";
import { RocAssetControlService } from "src/modules/rocAssetControl/service/rocAssetControl.service";
import { RocAssetControlQstnService } from "src/modules/rocAssetControlQstn/service/rocAssetControlQstn.service";

@Injectable()
export class AssessmentTaskService extends BaseService {
  constructor(
    @InjectConnection() connection: Connection,
    @Inject(DATABASE_CONSTANTS.AUDIT_DAO)
    private readonly AssessmentTaskDAO: AssessmentTaskDAO,
    private readonly questionairService: QuestionnaireService,
    private readonly projectService: ProjectService,
    private readonly rocAssetControl: RocAssetControlService,
    private readonly rocAssetControlQstn: RocAssetControlQstnService
  ) {
    super(connection);
  }

  @Transactional()
  async createAssesment(auditData: AssessmentTaskDTO) {
    const questionair = await this.questionairService.getQuestionnaireById(auditData.questionnaireId);
    if(questionair)
    {
      auditData.questionnaire = questionair;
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
    if (!project) throw new Error('Project not found');
  
    const currentScopingQSTRNR = (project.questionnaire || {}) as QuestionnaireDto;
    const questions = currentScopingQSTRNR.questions || [];
  
    const updatedQuestions: QuestionDto[] = questions.map(question => {
      if (question._id === questionId) {
        let response: string;
  
        if (Array.isArray(choiceValue)) {
          response = question.type === 'multiple_choice'
            ? choiceValue.join(', ')
            : choiceValue[0];
        } else {
          response = choiceValue;
        }
  
        return {
          ...question,
          userResponse: response
        };
      }
      return question;
    });
  
    const updatedQuestionnaire: QuestionnaireDto = {
      ...currentScopingQSTRNR,
      questions: updatedQuestions
    };
  
    return await this.AssessmentTaskDAO.update(project.id, {
      questionnaire: updatedQuestionnaire
    });
  }
  

  async submitResponseRoc(projectId: string, assessmentId: string) {
    const data: AssessmentTaskDTO = await this.AssessmentTaskDAO.findById(assessmentId);
    console.log("checking data of data ",data)
    const { questionnaire, deviceRefName, deviceType, primaryAEStakeholderId } = data;
  console.log("questionair",questionnaire)
    for (const q of questionnaire.questions || []) {
      const isExisting = await this.rocAssetControl.getFilterData({
        projectId,
        reqNo: q.requirements,
        subReqNo: q.subRequirements,
        controlNo: q.subControl,
        AEInternalAssessor: primaryAEStakeholderId,
        deviceType,
        deviceRef: deviceRefName,
        qstnrID: questionnaire.id,
      });
  
      if ((isExisting?.length || 0) === 0) {
        await this.rocAssetControl.create({
          assessmentId,
          projectId,
          reqNo: q.requirements,
          subReqNo: q.subRequirements,
          controlNo: q.subControl,
          AEInternalAssessor: primaryAEStakeholderId,
          deviceType,
          deviceRef: deviceRefName,
          qstnrID: questionnaire.id,
          qstnrName: questionnaire.title,
          qstnrDesc: questionnaire.description,
          deviceRefFinding: "",
          AIResponseSummary: "",
          identifiedGaps: [],
        });
      }
  
      await this.rocAssetControlQstn.create({
        projectId,
        deviceRef: deviceRefName,
        controlNo: q.subControl,
        qstnID: q._id,
        qstnDesc: q.text,
        response: q.userResponse || "NA",
        evidences: [],
      });
    }
  
    return { status: true, message: "Response Submitted Successfully" };
  }
}
