import { Injectable, Inject, NotFoundException } from "@nestjs/common";
import { BaseService } from "src/core/service/base.service";
import { InjectConnection } from "@nestjs/mongoose";
import { Connection } from "mongoose";
import { Transactional } from "src/core/decorators/transaction-decorator";
import { DATABASE_CONSTANTS } from "src/core/database/constant";
import { QuestionnaireService } from "src/modules/questionaire/services/questionnaire.service";
import { ProjectService } from "src/modules/project/service/project.service";
import { AssessmentTaskDAO } from "../dao/assessmentTask.dao";
import { AssessmentTaskDTO, EvidenceDto } from "../dtos/assessmentTask.dto";
import { userResponseDto } from "src/modules/project/dtos/updateProject.dto";
import { QuestionDto, QuestionnaireDto } from "src/modules/questionaire/dto/questionnaire.dto";
import { RocAssetControlService } from "src/modules/rocAssetControl/service/rocAssetControl.service";
import { RocAssetControlQstnService } from "src/modules/rocAssetControlQstn/service/rocAssetControlQstn.service";
import { BranchingLogic } from "src/modules/questionaire/model/branching-logic.interface";
import { EvaluateDto } from "src/modules/questionaire/dto/EvaluateDto.dto";
import { BranchEvaluator } from "src/modules/questionaire/classes/branch-evaluator";
import { UserContext } from "src/core/contexts/user.context";
import { v4 as uuidv4 } from 'uuid';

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
        audit: response,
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

 async allAssesmentbyAEStakeholder(projectId: string, primaryAEStakeholderId: string) {
  const data = await this.AssessmentTaskDAO.aggregate([
    {
      $match: {
        projectId,
        primaryAEStakeholderId,
      },
    },
    {
      $addFields: {
        totalQuestionCount: {
          $size: {
            $ifNull: ["$questionnaire.questions", []],
          },
        },
        answeredQuestionCount: {
          $size: {
            $filter: {
              input: "$questionnaire.questions",
              as: "question",
              cond: { 
                $and: [
                  { $ne: ["$$question.userResponse", null] },
                  { $ne: ["$$question.userResponse", ""] },
                  { $ne: ["$$question.userResponse", undefined] }
                ]
              },
            },
          },
        },
      },
    },
    {
      $addFields: {
        hasAllUserResponses: {
          $eq: ["$totalQuestionCount", "$answeredQuestionCount"],
        },
      },
    },
    {
      $project: {
        id: '$_id',
        projectId: 1,
        department: 1,
        deviceRefName: 1,
        primaryAEStakeholderId: 1,
        evidences: 1,
        createDtTime: 1,
        hasAllUserResponses: 1,
        'questionnaire.questions': 1,
        "questionnaire.currentQuestionTracker": 1,
        
      },
    },
  ]);
  return data;
}
  async userResponse(updateDto: userResponseDto): Promise<AssessmentTaskDTO> {
    const { questionId, choiceValue,assessmentId } = updateDto;

    const assessment = await this.AssessmentTaskDAO.findById(assessmentId);
  if (!assessment) throw new Error("Assessment not found");

  const questionnaire = assessment.questionnaire as QuestionnaireDto;
  if (!questionnaire || !questionnaire.questions) {
    throw new Error("Questionnaire not found in assessment");
  }

  questionnaire.currentQuestionTracker = questionId;
    const updatedQuestions: QuestionDto[] = questionnaire.questions.map(question => {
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
      ...questionnaire,
      questions: updatedQuestions
    };
  
    return await this.AssessmentTaskDAO.update(assessmentId, {
      questionnaire: updatedQuestionnaire
    });
  }
  
@Transactional()
async uploadEvidence(id: string, evidenceDTO: EvidenceDto) {
  const existing = await this.AssessmentTaskDAO.findById(id);
  if (!existing) {
    throw new NotFoundException(`Assessment Task with id ${id} not found`);
  }

  const evidenceWithNo = {
    ...evidenceDTO,
    evidenceNo: evidenceDTO.evidenceNo || `EV-${uuidv4().slice(0, 8)}`
  };

  const updatedEvidences = [...(existing.evidences || []), evidenceWithNo];

  const updated = await this.AssessmentTaskDAO.update(id, {
    evidences: updatedEvidences,
  });

  return updated;
}
  async submitResponseRoc(projectId: string, assessmentId: string) {
    const data: AssessmentTaskDTO = await this.AssessmentTaskDAO.findById(assessmentId);

    const { questionnaire, deviceRefName, deviceType, primaryAEStakeholderId,evidences } = data;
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
          evidences,
          identifiedGaps: [],
        });
      }

      const matchingEvidences = evidences.filter(
        (evidence) => evidence.questionId === q._id
      );
  
      await this.rocAssetControlQstn.create({
        projectId,
        deviceRef: deviceRefName,
        controlNo: q.subControl,
        qstnID: q._id,
        qstnDesc: q.text,
        response: q.userResponse || "NA",
        evidences: matchingEvidences.length > 0 ? matchingEvidences : [],
      });
    }
  
    return { status: true, message: "Response Submitted Successfully" };
  }

  async evaluateLogicTree({ questionnaireId, responses, currentQuestionId, assesmentId, projectId }: EvaluateDto) {
 
    const roles = UserContext.getInstance().getRoles();
    let assessment;
    let questionnaire;

    if (roles.includes('AEStakeholder')) {
      assessment = (await this.AssessmentTaskDAO.findById(assesmentId)).questionnaire;
      questionnaire = assessment;
    } else if (roles.includes('AEPoC')) {
      assessment = (await this.projectService.getProjectById(projectId)).scopingQSTRNRData;
         questionnaire = assessment.find(q => q.id === questionnaireId); 
    }
  
    if (!questionnaire) {
      throw new NotFoundException(`Questionnaire with question ${currentQuestionId} not found`);
    }
  
    const question = questionnaire.questions.find(q => q._id.toString() === currentQuestionId);
    if (!question?.formBranchingLogic) {
      return false;
    }
  
    const fixMissingOperations = (logic: BranchingLogic): BranchingLogic => {
      if ('conditions' in logic && Array.isArray(logic.conditions)) {
        return {
          ...logic,
          operation: logic.operation || 'AND', // default to AND
          conditions: logic.conditions.map(fixMissingOperations),
        };
      }
      return logic;
    };
  
    const evaluator = new BranchEvaluator(responses);
    const nextQuestionId = evaluator.evaluate({
      operation: 'OR',
      conditions: question.formBranchingLogic as BranchingLogic[],
      next: null,
    });
  
    if (!nextQuestionId) {
      if (question.alwaysGoTo) {
        const fallbackQuestion = questionnaire.questions.find(q => q._id.toString() === question.alwaysGoTo);
        if (!fallbackQuestion) {
          throw new NotFoundException(`AlwaysGoTo question with ID "${question.alwaysGoTo}" not found`);
        }
        return fallbackQuestion;
      }
      return null;
    }
  
    const nextQuestion = questionnaire.questions.find(q => q._id.toString() === nextQuestionId);
    if (!nextQuestion) {
      throw new NotFoundException(`Next question with ID "${nextQuestionId}" not found`);
    }
  
    return nextQuestion;
  }


async getGapEvidence(assessmentId: string) {
  const assessment = await this.AssessmentTaskDAO.findById(assessmentId);
  if (!assessment) {
    throw new NotFoundException(`Assessment with ID "${assessmentId}" not found`);
  }

  const questions = assessment.questionnaire?.questions || [];

  const fileUploadGaps = questions.filter(
    (q) =>
      q.type === "file_type" &&
      (!q.userResponse || q.userResponse.trim() === "")
  );

  return fileUploadGaps;
}

async deleteEvidence(assessmentId: string, questionId: string): Promise<{ success: boolean; message: string }> {
  const assessment = await this.AssessmentTaskDAO.findById(assessmentId);
  if (!assessment) {
    throw new NotFoundException(`Assessment with ID ${assessmentId} not found.`);
  }

  const updatedEvidences = assessment.evidences.filter(
    (evidence) => evidence.questionId !== questionId
  );

  await this.AssessmentTaskDAO.update(assessmentId, { evidences: updatedEvidences });

  return { success: true, message: `Evidence for question ${questionId} deleted.` };
}


async getEvidenceUploaded(assessmentId: string) {
  const assessment = await this.AssessmentTaskDAO.findById(assessmentId);
  if (!assessment) {
    throw new NotFoundException(`Assessment with ID "${assessmentId}" not found`);
  }
  return assessment.evidences;
}


async AssessmentTaskfindById(assessmentId: string) {
  const assessment = await this.AssessmentTaskDAO.findById(assessmentId);
  if (!assessment) {
    throw new NotFoundException(`Assessment with ID "${assessmentId}" not found`);
  }
  return assessment;

}
}
