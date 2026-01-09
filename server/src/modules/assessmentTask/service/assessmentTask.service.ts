import {
  Injectable,
  Inject,
  NotFoundException,
  BadRequestException,
  forwardRef,
} from "@nestjs/common";
import { BaseService } from "src/core/service/base.service";
import { InjectConnection } from "@nestjs/mongoose";
import { Connection, QueryOptions, Types } from "mongoose";
import { Transactional } from "src/core/decorators/transaction-decorator";
import { DATABASE_CONSTANTS } from "src/core/database/constant";
import { QuestionnaireService } from "src/modules/questionaire/services/questionnaire.service";
import { ProjectService } from "src/modules/project/service/project.service";
import { AssessmentTaskDAO } from "../dao/assessmentTask.dao";
import { AssessmentTaskDTO, EvidenceDto } from "../dtos/assessmentTask.dto";
import { userResponseDto } from "src/modules/project/dtos/updateProject.dto";
import {
  QuestionDto,
  QuestionnaireDto,
} from "src/modules/questionaire/dto/questionnaire.dto";
import { RocAssetControlService } from "src/modules/rocAssetControl/service/rocAssetControl.service";
import { RocAssetControlQstnService } from "src/modules/rocAssetControlQstn/service/rocAssetControlQstn.service";
import { BranchingLogic } from "src/modules/questionaire/model/branching-logic.interface";
import { EvaluateDto } from "src/modules/questionaire/dto/EvaluateDto.dto";
import { BranchEvaluator } from "src/modules/questionaire/classes/branch-evaluator";
import { UserContext } from "src/core/contexts/user.context";
import { UserService } from "src/modules/user/services/user.service";
import { OutboxService } from "src/core/outbox/services/outbox.service";
import { AssignTaskEvent } from "src/core/domain-events/assignTask-events";
import { AepocCreated } from "src/core/domain-events/aepocCreate-events";
import { ProjectAuditStage, UserRole, UserStatus } from "src/modules/authentication/Constant";
import { SubmitTranscriptDTO } from "../dtos/submitTranscript.dto";
import { randomUUID } from "crypto";
@Injectable()
export class AssessmentTaskService extends BaseService {
  constructor(
    @InjectConnection() connection: Connection,
    @Inject(DATABASE_CONSTANTS.AUDIT_DAO)
    private readonly AssessmentTaskDAO: AssessmentTaskDAO,
    private readonly questionairService: QuestionnaireService,
    @Inject(forwardRef(() => ProjectService))
  private readonly projectService: ProjectService,
    // private readonly rocAssetControl: RocAssetControlService,
    private readonly rocAssetControlQstn: RocAssetControlQstnService,
    private readonly userService: UserService,
    private readonly outBoxService: OutboxService,
    private readonly RocAssetControlService: RocAssetControlService
  ) {
    super(connection);
  }

  @Transactional()
  async createAssesment(auditData: AssessmentTaskDTO) {
    console.log("Creating assessment with data:", auditData);

    // Ensure deviceRefName is unique per project
    const existing = await this.AssessmentTaskDAO.find({
      projectId: auditData.projectId,
      deviceRefName: auditData.deviceRefName,
    });

    if (existing && existing.length > 0) {
      throw new BadRequestException(
        "Device reference name already exists for this project"
      );
    }

    const questionair = await this.questionairService.getQuestionnaireById(
      auditData.questionnaireId
    );
    if (questionair) {
      auditData.questionnaire = questionair;
    }

    const response = await this.AssessmentTaskDAO.create(auditData);
    const projectDetails = await this.projectService.getProjectById(
      auditData.projectId
    );
    const deviceObj = {
      deviceRefName: response.deviceRefName,
      deviceType: response.deviceType,
      questionnaireId: auditData.questionnaireId,
      department: response.department,
      primaryAEStakeholderId: auditData.primaryAEStakeholderId,
      questionnaireTitle: auditData.questionnaireTitle,
      assessorName: auditData.assessorName,
      questionnaireSent: auditData.questionnaireSent,
      ipAddress: response.ipAddress,
      id: response.id,
    };
    projectDetails.device = [...(projectDetails.device || []), deviceObj];
    await this.projectService.updateProjectDevice(
      auditData.projectId,
      projectDetails
    );
    if (!response) {
      
      return {
        message: "Failed to create audit",
        success: false,
      };
    }

    return {
      message: "Audit Created successfully",
      audit: response,
      success: true,
    };
  }

  async allAssesment(id: string): Promise<AssessmentTaskDTO[]> {
    const filter = {
      projectId: id,
    };
    return await this.AssessmentTaskDAO.find(filter);
  }

  async allAssesmentbyAEStakeholder(
    projectId: string,
    primaryAEStakeholderId: string,
    query: {
      complianceType?: string;
      search?: string;
      sort?: Record<string, string | number>;
    }
  ) {
    console.log("query------->", query);

    // -----------------------------------------
    // ⭐ MATCH FILTER (TS-safe dynamic object)
    // -----------------------------------------
    const matchStage: Record<string, unknown> = {
      projectId,
      primaryAEStakeholderId,
    };

    if (query.search) {
      matchStage.deviceType = { $regex: query.search, $options: "i" };
    }
    if (query.complianceType &&
  query.complianceType.toUpperCase() !== "ALL") {
      matchStage["questionnaire.complianceType"] = query.complianceType;
    }

    const sortStage: Record<string, 1 | -1> = {};

    if (query.sort && typeof query.sort === "object") {
      Object.keys(query.sort).forEach((key) => {
        let direction = query.sort![key];

        if (typeof direction === "string") {
          direction = direction.toLowerCase();
        }

        sortStage[key] = direction === "asc" || direction === 1 ? 1 : -1;
      });
    }

    const pipeline: Record<string, unknown>[] = [{ $match: matchStage }];

    if (Object.keys(sortStage).length > 0) {
      pipeline.push({ $sort: sortStage });
    }

    pipeline.push({
      $facet: {
        items: [
          {
            $addFields: {
              totalQuestionCount: {
                $size: { $ifNull: ["$questionnaire.questions", []] },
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
                        { $ne: ["$$question.userResponse", undefined] },
                      ],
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
              id: "$_id",
              projectId: 1,
              department: 1,
              deviceRefName: 1,
              deviceType: 1,
              primaryAEStakeholderId: 1,
              evidences: 1,
              createDtTime: 1,
              hasAllUserResponses: 1,
              "questionnaire.questions": 1,
              "questionnaire.currentQuestionTracker": 1,
              "questionnaire.isCompletedAllQuestions": 1,
              "questionnaire.complianceType": 1,
              "questionnaire.title": 1,
              "questionnaire.description": 1,
              "questionnaire.id": 1,
            },
          },
        ],
        totalCount: [{ $count: "count" }],
      },
    });

    const data = await this.AssessmentTaskDAO.aggregate(pipeline);

    const items = data[0].items;
    const totalCount = data[0].totalCount[0]?.count || 0;

    return {
      items,
      totalCount,
    };
  }

  async allAssesmentStakeholders(id: string) {
    const filter = {
      projectId: id,
    };

    const projectDetails = await this.projectService.getProjectById(id);
    const devices = await this.AssessmentTaskDAO.find(filter);
    const gaps = await this.RocAssetControlService.getStakeholderGaps(id);

    const assessorList = projectDetails?.aeInternalAssessors || [];

    // Add department to each filteredGap based on AEInternalAssessor
    const enrichedFilteredGaps =
      gaps?.filteredGaps?.map((gap) => {
        const assessor = assessorList.find(
          (a) => a.email.toLowerCase() === gap.AEInternalAssessor.toLowerCase()
        );

        return {
          ...gap,
          department: assessor?.department || null,
        };
      }) || [];

    return {
      devices,
      projectDetails,

      gaps: {
        ...gaps,
        filteredGaps: enrichedFilteredGaps,
      },
    };
  }

  async userResponse(updateDto: userResponseDto): Promise<AssessmentTaskDTO> {
    const { questionId, choiceValue, assessmentId } = updateDto;

    const assessment = await this.AssessmentTaskDAO.findById(assessmentId);
    if (!assessment) throw new Error("Assessment not found");

    const questionnaire = assessment.questionnaire as QuestionnaireDto;
    if (!questionnaire || !questionnaire.questions) {
      throw new Error("Questionnaire not found in assessment");
    }

    questionnaire.currentQuestionTracker = questionId;
    const updatedQuestions: QuestionDto[] = questionnaire.questions.map(
      (question) => {
        if (question._id === questionId) {
          const isArray = Array.isArray(choiceValue);
          let userResponse;

          switch (question.type) {
            case "short_text":
            case "long_text":
            case "single_choice":
            case "file_type":
              userResponse = isArray ? choiceValue[0] : choiceValue;
              break;

            case "multiple_choice":
              userResponse = isArray ? choiceValue : [choiceValue];
              break;

            default:
              userResponse = question.userResponse;
          }

          return { ...question, userResponse };
        }
        return question;
      }
    );

    const updatedQuestionnaire: QuestionnaireDto = {
      ...questionnaire,
      questions: updatedQuestions,
    };

    return await this.AssessmentTaskDAO.update(assessmentId, {
      questionnaire: updatedQuestionnaire,
    });
  }

  @Transactional()
  async uploadEvidence(id: string, evidenceDTO: EvidenceDto) {
    const existing = await this.AssessmentTaskDAO.findById(id);
    if (!existing) {
      throw new NotFoundException(`Assessment Task with id ${id} not found`);
    }
    let refName = "";

    if (evidenceDTO.evidenceCategory.toLowerCase() === "document") {
      refName = `Doc-${(Date.now() + Math.floor(Math.random() * 100))
        .toString()
        .slice(-5)}`;
    } else if (evidenceDTO.evidenceCategory.toLowerCase() === "interview") {
      refName = `Int-${(Date.now() + Math.floor(Math.random() * 100))
        .toString()
        .slice(-5)}`;
    } else {
      refName = `Evidence-${(Date.now() + Math.floor(Math.random() * 100))
        .toString()
        .slice(-5)}`;
    }
    const evidenceWithCategory = {
      ...evidenceDTO,
      evidenceCategory: evidenceDTO.evidenceCategory || "document",
      refName: refName || "",
      testingProcedure: evidenceDTO.testingProcedure || "",
      uploadedAt: evidenceDTO.uploadedAt || new Date(),
    };

    const updatedEvidences = [
      ...(existing.evidences || []),
      evidenceWithCategory,
    ];

    const updated = await this.AssessmentTaskDAO.update(id, {
      evidences: updatedEvidences,
    });

    return updated;
  }
  async submitResponseRoc(projectId: string, assessmentId: string) {
    const data: AssessmentTaskDTO =
      await this.AssessmentTaskDAO.findById(assessmentId);

    const {
      questionnaire,
      deviceRefName,
      deviceType,
      primaryAEStakeholderId,
      evidences,
    } = data;
    const primaryAEStakeholdername = await this.userService.findUserByEmail(
      primaryAEStakeholderId
    );
    if (questionnaire) {
      this.AssessmentTaskDAO.update(assessmentId, {
        questionnaire: {
          ...questionnaire,
          isCompletedAllQuestions: true,
          currentQuestionTracker: "",
        },
      });
    }
    for (const q of questionnaire.questions || []) {
      const isExisting = await this.RocAssetControlService.getFilterData({
        projectId,
        reqNo: q.requirements,
        subReqNo: q.subRequirements,
        controlNo: q.subControl,
        AEInternalAssessor: primaryAEStakeholderId,
        AEInternalAssessorName: primaryAEStakeholdername.name,
        deviceType,
        deviceRef: deviceRefName,
        qstnrID: questionnaire.id,
      });

      if ((isExisting?.length || 0) === 0) {
        await this.RocAssetControlService.create({
          assessmentId,
          projectId,
          reqNo: q.requirements,
          subReqNo: q.subRequirements,
          controlNo: q.subControl,
          AEInternalAssessor: primaryAEStakeholderId,
          AEInternalAssessorName: primaryAEStakeholdername.name,
          deviceType,
          deviceRef: deviceRefName,
          qstnrID: questionnaire.id,
          qstnrName: questionnaire.title,
          qstnrDesc: questionnaire.description,
          deviceRefFinding: "",
          AIResponseSummary: "",
          evidences,
          identifiedGaps: [],
          evidenceReference: q.evidenceReference,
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
        response: Array.isArray(q.userResponse)
          ? q.userResponse.join(", ")
          : q.userResponse || "NA",
        evidences: matchingEvidences.length > 0 ? matchingEvidences : [],
        evidenceReference: q.evidenceReference,
      });
    }

    return { status: true, message: "Response Submitted Successfully" };
  }

  async evaluateLogicTree({
    questionnaireId,
    responses,
    currentQuestionId,
    assesmentId,
    projectId,
  }: EvaluateDto) {
    const roles = UserContext.getInstance().getRoles();
    let assessment;
    let questionnaire;

    if (roles.includes("AE Internal Assessor")) {
      assessment = (await this.AssessmentTaskDAO.findById(assesmentId))
        .questionnaire;
      questionnaire = assessment;
    } else if (roles.includes("AE POC")) {
      assessment = (await this.projectService.getProjectById(projectId))
        .scopingQSTRNRData;
      questionnaire = assessment.find((q) => q.id === questionnaireId);
    }

    if (!questionnaire) {
      throw new NotFoundException(
        `Questionnaire with question ${currentQuestionId} not found`
      );
    }

    const question = questionnaire.questions.find(
      (q) => q._id.toString() === currentQuestionId
    );
    if (!question?.formBranchingLogic) {
      return false;
    }

    const fixMissingOperations = (logic: BranchingLogic): BranchingLogic => {
      if ("conditions" in logic && Array.isArray(logic.conditions)) {
        return {
          ...logic,
          operation: logic.operation || "AND", // default to AND
          conditions: logic.conditions.map(fixMissingOperations),
        };
      }
      return logic;
    };

    const evaluator = new BranchEvaluator(responses);
    const nextQuestionId = evaluator.evaluate({
      operation: "OR",
      conditions: question.formBranchingLogic as BranchingLogic[],
      next: null,
    });

    if (!nextQuestionId) {
      if (question.alwaysGoTo) {
        const fallbackQuestion = questionnaire.questions.find(
          (q) => q._id.toString() === question.alwaysGoTo
        );
        if (!fallbackQuestion) {
          throw new NotFoundException(
            `AlwaysGoTo question with ID "${question.alwaysGoTo}" not found`
          );
        }
        return fallbackQuestion;
      }
      return null;
    }

    const nextQuestion = questionnaire.questions.find(
      (q) => q._id.toString() === nextQuestionId
    );
    if (!nextQuestion) {
      throw new NotFoundException(
        `Next question with ID "${nextQuestionId}" not found`
      );
    }

    return nextQuestion;
  }

  async getGapEvidence(assessmentId: string) {
    const assessment = await this.AssessmentTaskDAO.findById(assessmentId);
    if (!assessment) {
      throw new NotFoundException(
        `Assessment with ID "${assessmentId}" not found`
      );
    }

    const questions = assessment.questionnaire?.questions || [];

    const fileUploadGaps = questions.filter(
      (q) =>
        q.type === "file_type" &&
        (!q.userResponse ||
          (typeof q.userResponse === "string" && q.userResponse.trim() === ""))
    );

    return fileUploadGaps;
  }

  async deleteEvidence(
    assessmentId: string,
    questionId: string
  ): Promise<{ success: boolean; message: string }> {
    const assessment = await this.AssessmentTaskDAO.findById(assessmentId);
    if (!assessment) {
      throw new NotFoundException(
        `Assessment with ID ${assessmentId} not found.`
      );
    }

    const updatedEvidences = assessment.evidences.filter(
      (evidence) => evidence.questionId !== questionId
    );

    await this.AssessmentTaskDAO.update(assessmentId, {
      evidences: updatedEvidences,
    });

    return {
      success: true,
      message: `Evidence for question ${questionId} deleted.`,
    };
  }

  async getEvidenceUploaded(assessmentId: string) {
    const assessment = await this.AssessmentTaskDAO.findById(assessmentId);
    if (!assessment) {
      throw new NotFoundException(
        `Assessment with ID "${assessmentId}" not found`
      );
    }
    return assessment.evidences;
  }

  async getInterviewEvidences(projectId: string) {
    const assessments = await this.AssessmentTaskDAO.find({ projectId });
    if (!assessments || assessments.length === 0) {
      throw new NotFoundException(
        `No assessments found for project ID "${projectId}"`
      );
    }

    const allEvidences: EvidenceDto[] = [];
    for (const assessment of assessments) {
      if (assessment.evidences && assessment.evidences.length > 0) {
        allEvidences.push(...assessment.evidences);
      }
    }

    // Filter by category and remove duplicates based on URL
    const evidenceMap = new Map<string, EvidenceDto>();
    for (const evidence of allEvidences) {
      if (
        evidence.evidenceCategory &&
        evidence.evidenceCategory.toLowerCase() === "interview" &&
        evidence.url
      ) {
        if (!evidenceMap.has(evidence.url)) {
          evidenceMap.set(evidence.url, evidence);
        }
      }
    }

    return Array.from(evidenceMap.values());
  }

  async getDocumentEvidences(projectId: string) {
    const assessments = await this.AssessmentTaskDAO.find({ projectId });
    if (!assessments || assessments.length === 0) {
      throw new NotFoundException(
        `No assessments found for project ID "${projectId}"`
      );
    }

    const allEvidences: EvidenceDto[] = [];
    for (const assessment of assessments) {
      if (assessment.evidences && assessment.evidences.length > 0) {
        allEvidences.push(...assessment.evidences);
      }
    }

    // Filter by category and remove duplicates based on URL
    const evidenceMap = new Map<string, EvidenceDto>();
    for (const evidence of allEvidences) {
      if (
        evidence.evidenceCategory &&
        evidence.evidenceCategory.toLowerCase() === "document" &&
        evidence.url
      ) {
        if (!evidenceMap.has(evidence.url)) {
          evidenceMap.set(evidence.url, evidence);
        }
      }
    }

    return Array.from(evidenceMap.values());
  }

  async getOtherEvidences(projectId: string) {
    const assessments = await this.AssessmentTaskDAO.find({ projectId });
    if (!assessments || assessments.length === 0) {
      throw new NotFoundException(
        `No assessments found for project ID "${projectId}"`
      );
    }

    const allEvidences: EvidenceDto[] = [];
    for (const assessment of assessments) {
      if (assessment.evidences && assessment.evidences.length > 0) {
        allEvidences.push(...assessment.evidences);
      }
    }

    // Filter by category and remove duplicates based on URL
    const evidenceMap = new Map<string, EvidenceDto>();
    for (const evidence of allEvidences) {
      if (
        evidence.evidenceCategory &&
        evidence.evidenceCategory.toLowerCase().startsWith("other-") &&
        evidence.url
      ) {
        if (!evidenceMap.has(evidence.url)) {
          evidenceMap.set(evidence.url, evidence);
        }
      }
    }

    return Array.from(evidenceMap.values());
  }

  async sendEmailsToStakeholders(
    projectId: string,
    sendType: "latest" | "all",
    stakeholderEmails: string[]
  ) {
    const projectDetails = await this.projectService.getProjectById(projectId);
    if (!projectDetails) {
      throw new Error(`Project with ID ${projectId} not found`);
    }

    let tasksToProcess: AssessmentTaskDTO[] = [];

    if (sendType === "latest") {
      // Get the latest task for each stakeholder that hasn't had emails sent
      for (const email of stakeholderEmails) {
        const tasks = await this.AssessmentTaskDAO.find({
          projectId,
          primaryAEStakeholderId: email,
          emailSent: false,
        });

        if (tasks.length > 0) {
          // Get the latest task (most recently created)
          const latestTask = tasks.sort(
            (a, b) =>
              new Date(b.createDtTime).getTime() -
              new Date(a.createDtTime).getTime()
          )[0];
          tasksToProcess.push(latestTask);
        }
      }
    } else {
      // Get all tasks that haven't had emails sent
      tasksToProcess = await this.AssessmentTaskDAO.find({
        projectId,
        emailSent: false,
      });
    }

    const processedUsers = new Set<string>();
    const processedTasks = new Set<string>();
    const usersToAddToProject = new Set<string>();

    for (const task of tasksToProcess) {
      const email = task.primaryAEStakeholderId;
      if (!email || processedUsers.has(email)) continue;

      // Check if aeInternalAssessors exists and find the assessor details
      const assessorDetails = projectDetails.aeInternalAssessors?.find(
        (assessor: any) => assessor.email === email
      );

      if (!assessorDetails) {
        console.log(`Assessor details not found for email: ${email}`);
        continue;
      }

      let aeStakeHolder = await this.userService.findUserByEmail(email);
      let isNewUser = false;

      if (!aeStakeHolder) {
        isNewUser = true;

        const newUser: any = {
          username: assessorDetails.email,
          email: assessorDetails.email,
          password: "Test@123",
          name: assessorDetails.name,
          roles: [UserRole.AEStakeholder],
          countryCode: 91,
          mobileNumber: Number(assessorDetails.mobileNumber),
          status: UserStatus.Active,
          createdBy: "system",
          defaultPasswordchange: true,
        };

        const result = await this.userService.createUser(newUser);
        aeStakeHolder = result.data;
      }

      // Check if user is already assigned to the project
      const isUserAlreadyAssigned = projectDetails.assignedTo?.some(
        (assignedUser: any) =>
          assignedUser.id === aeStakeHolder.id &&
          assignedUser.role === UserRole.AEStakeholder
      );

      // Add to project if user is not already assigned (regardless of whether they are new to system or not)
      if (!isUserAlreadyAssigned) {
        const aeStakeHolderAssignment = {
          id: aeStakeHolder.id,
          name: aeStakeHolder.name,
          role: UserRole.AEStakeholder,
        };

        if (!projectDetails.assignedTo) {
          projectDetails.assignedTo = [];
        }
        projectDetails.assignedTo.push(aeStakeHolderAssignment);
        usersToAddToProject.add(email);
      }

      // Send appropriate email events
      if (isNewUser) {
        await this.outBoxService.publishDomainEvent(
          new AepocCreated([aeStakeHolder.id])
        );
      }

      // Always send task assignment email (for both new and existing users)
      await this.outBoxService.publishDomainEvent(
        new AssignTaskEvent([aeStakeHolder.id])
      );

      // Mark tasks as email sent
      const tasksForThisUser = await this.AssessmentTaskDAO.find({
        projectId,
        primaryAEStakeholderId: email,
        emailSent: false,
      });

      for (const taskToUpdate of tasksForThisUser) {
        await this.AssessmentTaskDAO.update(taskToUpdate.id, {
          emailSent: true,
        });
      }
      const options: Intl.DateTimeFormatOptions = {
        day: "2-digit",
        month: "short",
        year: "numeric",
        timeZone: "Asia/Kolkata",
      };

      const today = new Date().toLocaleDateString("en-GB", options);
      // Result → "22 Dec 2025"

      const stakeholderDevices = projectDetails.device?.filter(
        (dev) => dev.primaryAEStakeholderId === email
      );

      for (const dev of stakeholderDevices) {
        await this.projectService.updateDeviceQuestionnaireSent(
          projectId,
          dev.id,
          today
        );
      }
      processedUsers.add(email);
    }

    // Only update project if there are new users to add
    if (usersToAddToProject.size > 0) {
      await this.projectService.updateProject(projectId, {
        __v: projectDetails.__v,
        assignedTo: Array.isArray(projectDetails.assignedTo)
          ? projectDetails.assignedTo.filter(
              (entity, index, self) =>
                index ===
                self.findIndex(
                  (e) => e.id === entity.id && e.role === entity.role
                )
            )
          : [],
      });
    }
    
    await this.projectService.projectStageChange(projectId, ProjectAuditStage.ASSESSMENT);
    return {
      message: `Emails have been sent to ${processedUsers.size} stakeholders regarding ${tasksToProcess.length} tasks.${usersToAddToProject.size > 0 ? ` ${usersToAddToProject.size} users added to project assignment.` : ""}`,
      processedUsers: processedUsers.size,
      processedTasks: tasksToProcess.length,
      newUsersAdded: usersToAddToProject.size,
    };
  }

  async AssessmentTaskfindById(assessmentId: string) {
    const assessment = await this.AssessmentTaskDAO.findById(assessmentId);
    if (!assessment) {
      throw new NotFoundException(
        `Assessment with ID "${assessmentId}" not found`
      );
    }
    return assessment;
  }

  async assessmentEvidenceTracker(projectId: string) {
    const assessments = await this.AssessmentTaskDAO.find({ projectId });

    if (!assessments || assessments.length === 0) {
      throw new NotFoundException(
        `Assessment with ID "${projectId}" not found`
      );
    }

    const result = [];
    for (const assessment of assessments) {
      const {
        questionnaire,
        evidences = [],
        deviceRefName,
        deviceType,
        primaryAEStakeholderId,
      } = assessment;

      if (!questionnaire?.questions?.length) continue;

      for (const question of questionnaire.questions) {
        const evidenceMatch = evidences.find(
          (e) => e.questionId === question._id
        );
        result.push({
          id: question.subControl || "N/A",
          deviceRefName: deviceRefName || "N/A",
          deviceType: deviceType || "N/A",
          questionnaire: questionnaire.title || "N/A",
          question: question.text || "N/A",
          latestEvidence: evidenceMatch ? [evidenceMatch.name] : [],
          AEInternalAssessor: primaryAEStakeholderId || "N/A",
          SubmittedOn: evidenceMatch?.uploadedAt
            ? new Date(evidenceMatch.uploadedAt).toLocaleDateString("en-IN")
            : "N/A",
          Status: evidenceMatch ? "Uploaded" : "Missing",
        });
      }
    }

    return result;
  }

  async storeTranscript(
    assesmentId: string,
    submitTranscriptDto: SubmitTranscriptDTO
  ) {
    const assesment: any = await this.AssessmentTaskDAO.findById(assesmentId);
    if (!assesment) return;

    const existingTranscripts = assesment.chatTranscripts || [];
    const existingIndex = existingTranscripts.findIndex(
      (t: any) => t.questionnaireId === submitTranscriptDto.questionnaireId
    );

    let updatedTranscripts;
    if (existingIndex >= 0) {
      updatedTranscripts = [...existingTranscripts];
      updatedTranscripts[existingIndex] = {
        questionnaireId: submitTranscriptDto.questionnaireId,
        transcript: submitTranscriptDto.transcript,
      };
    } else {
      updatedTranscripts = [
        ...existingTranscripts,
        {
          questionnaireId: submitTranscriptDto.questionnaireId,
          transcript: submitTranscriptDto.transcript,
        },
      ];
    }

    const updatedAssessment = {
      ...assesment,
      chatTranscripts: updatedTranscripts,
    };

    return this.AssessmentTaskDAO.update(assesmentId, updatedAssessment);
  }

  async getTranscript(assessmentId: string) {
    const assesment = await this.AssessmentTaskDAO.findById(assessmentId);
    if (!assesment) return;

    const transcript = assesment.chatTranscripts;
    return transcript[0].transcript;
  }

  async deleteAssessmentsByProjectAndDevice(
    projectId: string,
    deviceRefName: string
  ) {
    const assessments = await this.AssessmentTaskDAO.find({
      projectId,
      deviceRefName,
    });

    if (!assessments || assessments.length === 0) {
      return {
        message: "No assessments found for the specified device",
      };
    }

    for (const assessment of assessments) {
      if (assessment.id) {
        await this.AssessmentTaskDAO.delete(assessment.id);
      }
    }

    return {
      message: "Assessments deleted successfully",
    };
  }

  async getAssessorCardsByProject(
    projectId: string,
    sort?: Record<string, 1 | -1 | "asc" | "desc">,
    search?: string,
    page = 1,
    limit = 5
  ) {
    if (limit > 10) {
      console.error("Invalid limit value:", limit);
      return; // or return [], or throw error
    }
    const mongoSort: Record<string, 1 | -1> = {};

    if (sort) {
      for (const key of Object.keys(sort)) {
        const value = sort[key];
        mongoSort[key] = value === "desc" || value === -1 ? -1 : 1;
      }
    }

    const skip = (page - 1) * limit;

    const pipeline: Record<string, unknown>[] = [
      {
        $match: {
          $or: [
            { projectId: new Types.ObjectId(projectId) },
            { projectId: projectId },
          ],
        },
      },

      {
        $group: {
          _id: "$primaryAEStakeholderId",
          primaryAEStakeholderId: { $first: "$primaryAEStakeholderId" },
          assessorName: { $first: "$assessorName" },
          totalAssignments: { $sum: 1 },
          lastAssignedDate: { $max: "$createDtTime" },
          assessments: {
            $push: {
              tracker: "$questionnaire.currentQuestionTracker",
              completed: "$questionnaire.isCompletedAllQuestions",
            },
          },
        },
      },

      {
        $addFields: {
          status: {
            $switch: {
              branches: [
                // 1️⃣ In Progress:
                // Any task started OR mix of completed + not started
                {
                  case: {
                    $or: [
                      {
                        $anyElementTrue: {
                          $map: {
                            input: "$assessments",
                            as: "a",
                            in: {
                              $and: [
                                { $ne: ["$$a.tracker", ""] },
                                { $eq: ["$$a.completed", false] },
                              ],
                            },
                          },
                        },
                      },
                      {
                        $and: [
                          {
                            $anyElementTrue: {
                              $map: {
                                input: "$assessments",
                                as: "a",
                                in: { $eq: ["$$a.completed", true] },
                              },
                            },
                          },
                          {
                            $anyElementTrue: {
                              $map: {
                                input: "$assessments",
                                as: "a",
                                in: { $eq: ["$$a.completed", false] },
                              },
                            },
                          },
                        ],
                      },
                    ],
                  },
                  then: "In Progress",
                },

                // 2️⃣ Completed: all completed
                {
                  case: {
                    $allElementsTrue: {
                      $map: {
                        input: "$assessments",
                        as: "a",
                        in: { $eq: ["$$a.completed", true] },
                      },
                    },
                  },
                  then: "Completed",
                },
              ],
              default: "Not Started",
            },
          },
        },
      },

      {
        $project: {
          _id: 0,
          assessorName: 1,
          primaryAEStakeholderId: 1,
          totalAssignments: 1,
          lastAssignedDate: 1,
          status: 1,
        },
      },
    ];
    if (search && search.trim()) {
      pipeline.push({
        $match: {
          assessorName: {
            $regex: search,
            $options: "i",
          },
        },
      });
    }

    if (Object.keys(mongoSort).length > 0) {
      pipeline.push({ $sort: mongoSort });
    }

    pipeline.push({
      $facet: {
        data: [{ $skip: skip }, { $limit: limit }],
        meta: [{ $count: "total" }],
      },
    });

    const result = await this.AssessmentTaskDAO.aggregate(pipeline);

    return {
      data: result[0]?.data || [],
      totalCount: result[0]?.meta[0]?.total || 0,
      page,
      limit,
    };
  }

  async deleteAssessment(assessmentId: string) {
    const deleted = await this.AssessmentTaskDAO.delete(assessmentId);

    if (!deleted) {
      throw new NotFoundException("Assessment not found");
    }

    return {
      message: "Assessment deleted successfully",
    };
  }
}
