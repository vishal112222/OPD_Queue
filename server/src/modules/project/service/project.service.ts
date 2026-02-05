import {
  Injectable,
  Inject,
  ForbiddenException,
  BadRequestException,
} from "@nestjs/common";
import { BaseService } from "src/core/service/base.service";
import { InjectConnection } from "@nestjs/mongoose";
import { Connection } from "mongoose";
import { Transactional } from "src/core/decorators/transaction-decorator";
import { ProjectDTO } from "../dtos/project.dto";
import { DATABASE_CONSTANTS } from "src/core/database/constant";
import { ProjectDAO } from "../dao/Project.dao";
import {
  ProjectAuditStage,
  ProjectStatus,
  UserRole,
  UserStatus,
} from "src/modules/authentication/Constant";
import { UpdateProjectDto, userResponseDto } from "../dtos/updateProject.dto";
import { UploadDocumentDTO } from "../dtos/uploadDocuments.dto";
import { ClientService } from "src/modules/client/services/client.service";
import { UserService } from "src/modules/user/services/user.service";
import { UserDTO } from "src/modules/user/dtos/User.dto";
import { PasswordHashingService } from "src/modules/authentication/services/password-hasing.service";
import {
  DEFAULT_QUERY_OPTIONS,
  FilterOptions,
  QueryOptions,
} from "src/core/database/query-options.interface";
import {
  ProjectResponseDTO,
  ProjectUpdateResponseDTO,
} from "../dtos/projectCreateResponse.dto";
import { ClientDTO } from "src/modules/client/dto/client.dto";
import { QuestionnaireService } from "src/modules/questionaire/services/questionnaire.service";
import { QuestionnaireDto } from "src/modules/questionaire/dto/questionnaire.dto";
import { UpdateClientDTO } from "src/modules/client/dto/updateClient.dto";
import { CreateProjectEvent } from "src/core/domain-events/createproject-events";
import { AssignTaskEvent } from "src/core/domain-events/assignTask-events";
import { AepocCreated } from "src/core/domain-events/aepocCreate-events";
import { OutboxService } from "src/core/outbox";
import { UserContext } from "src/core/contexts/user.context";
import { cdeDocument, cdeDocx } from "../dtos/cdeDocx.dto";
import { S3Service } from "src/modules/s3/service/s3.service";
import { HttpService } from "@nestjs/axios";
import FormData from "form-data";
import { adminProjectResponse } from "../dtos/adminProjectResponse.dto";
import { EmailService } from "src/modules/email/mail.service";
import { SubmitTranscriptDTO } from "../dtos/submitTranscript.dto";
import { AssessmentTaskService } from "../../assessmentTask/service/assessmentTask.service";
import { scopeDocumentSent } from "src/core/domain-events/scopeDocumentSent";
import { scopeDocumentApproved } from "src/core/domain-events/scopeDocumentApproved";
import { scopeDocumentRejected } from "src/core/domain-events/scopeDocumentRejected";

@Injectable()
export class ProjectService extends BaseService {
  constructor(
    @InjectConnection() connection: Connection,
    @Inject(DATABASE_CONSTANTS.PROJECT_DAO)
    private readonly projectDao: ProjectDAO,
    private readonly clientService: ClientService,
    private readonly userService: UserService,
    private readonly questionaireService: QuestionnaireService,
    private readonly outBoxService: OutboxService,
    private readonly s3Service: S3Service,
    private readonly httpService: HttpService,
    private readonly emailService: EmailService,
    private readonly assesmentService: AssessmentTaskService
  ) {
    super(connection);
  }

  // Convert a simple Markdown-like string to sanitized HTML.
  private convertMarkdownToHtml(md: string | undefined): string | undefined {
    if (!md || typeof md !== 'string') return undefined;

    let html = md
      .replace(/### (.*?)(?=\n|$)/g, '<h3>$1</h3>')
      .replace(/## (.*?)(?=\n|$)/g, '<h2>$1</h2>')
      .replace(/# (.*?)(?=\n|$)/g, '<h1>$1</h1>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/- (.*?)(?=\n|$)/g, '<li>$1</li>')
      .replace(/(\n|^)(\s*<li>.*?<\/li>)(?=\n|$)/g, '<ul>$2</ul>')
      .replace(/---/g, '<hr/>')
      .replace(/\n\n/g, '</p><p>')
      .replace(/^\s*/m, '<p>')
      .replace(/\s*$/m, '</p>');

    try {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const DOMPurify = require('isomorphic-dompurify');
      html = DOMPurify.sanitize(html);
    } catch (e) {
      // eslint-disable-next-line no-console
      console.warn('DOMPurify sanitize failed, proceeding without sanitize', e);
    }

    return html;
  }

  // Escape special regex characters for safe dynamic regex usage.
  private escapeRegex(value: string): string {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  @Transactional()
  async createProject(projectData: ProjectDTO): Promise<ProjectResponseDTO> {
    const trimmedName = projectData.projectName?.trim();

    if (!trimmedName) {
      throw new BadRequestException("Project name is required");
    }

    const existingProject = await this.projectDao.findOne({
      projectName: {
        $regex: `^${this.escapeRegex(trimmedName)}$`,
        $options: "i",
      },
    });

    if (existingProject) {
      throw new BadRequestException("A project with this name already exists");
    }

    projectData.projectName = trimmedName;
    projectData.status = ProjectStatus.DRAFT;
    projectData.currentAuditStage = ProjectAuditStage.PRE_SCOPING;
    const response = await this.projectDao.create(projectData);
    // const userId = UserContext.getInstance().getUserId();
    // const event = new CreateProjectEvent([userId]);
    // await this.outBoxService.publishDomainEvent(event);
    if (response) {
      return {
        message: "Project onboarded successfully",
        projectId: response.id,
      };
    }
  }

  async updateProject(
    id: string,
    projectData: UpdateProjectDto | ProjectDTO
  ): Promise<ProjectUpdateResponseDTO> {
    
    const existingProject = (await this.projectDao.findById(id)) as ProjectDTO;
    if (projectData.client) {
      projectData.clientInfo = await this.getClientDetails(projectData.client);
    }

    if (projectData.scopingQSTRNR) {
      if (Array.isArray(projectData.scopingQSTRNR)) {
        projectData.scopingQSTRNRData = await Promise.all(
          projectData.scopingQSTRNR.map((id: string) =>
            this.getQuestionaireData(id)
          )
        );
        projectData.status = ProjectStatus.InProgress;
      }
    }

    if (!projectData?.scopingQSTRNR) {
      const sentEmails = new Set<string>();
      const qaUsers =
        projectData?.assignedTo?.filter(
          (a) => a.role === "QSA" || a.role === "QA"
        ) || [];

      for (const { id } of qaUsers) {
        const user = await this.userService.findUserById(id);
        if (user?.email && !sentEmails.has(user.email)) {
          await this.sendProjectAssignEmail(id, user.email);
          sentEmails.add(user.email);
          // await this.emailService.sendEmail(
          //   user.email,
          //   "Project Assigned",
          //   `project has assigned to you `
          // );
        }
      }
    }

    if (projectData.auditEntity) {
      const projectDataClient = await this.projectDao.findById(id);

      const data: UpdateClientDTO = {
        auditEntity: {
          pocEmail: projectData.auditEntity.pocEmail,
          pocName: projectData.auditEntity.pocName,
          pocPhoneNumber: projectData.auditEntity.pocPhoneNumber,
          assessedEntityname: projectData.auditEntity.assessedEntityname,
          assessedDba: projectData.auditEntity.assessedDba,
          assessedWebsiteLink: projectData.auditEntity.assessedWebsiteLink,
        },

        __v: 0,
      };

      await this.clientService.updateClient(
        (projectDataClient.clientInfo as any)?.clientId,
        data
      );

      console.log(
        "(projectDataClient.clientInfo as any)?.clientId",
        projectDataClient
      );
    }

    if (projectData.aeInternalAssessors) {
      const existingAssessors = existingProject.aeInternalAssessors || [];
      const assessorData = projectData.aeInternalAssessors[0];

      const originalEmail = assessorData.email;

      // Detect duplicates except for the same assessor
      const isDuplicate = existingAssessors.some(
        (assessor) =>
          assessor.email === assessorData.email &&
          assessor.email !== originalEmail // allow same record
      );

      if (isDuplicate) {
        throw new Error(
          "Duplicate stakeholder entry found. This email already exists."
        );
      }

      // If editing → update the record
      const isEditing = existingAssessors.some(
        (assessor) => assessor.email === originalEmail
      );

      if (isEditing) {
        // Replace the old record with updated one
        existingProject.aeInternalAssessors = existingAssessors.map(
          (assessor) =>
            assessor.email === originalEmail ? assessorData : assessor
        );

        await this.projectDao.update(id, existingProject);

        return { message: "AE Internal Assessor updated successfully" };
      }

      // Otherwise → ADD NEW ASSESSOR
      let aeInternalAssessor = await this.userService.findUserByEmail(
        assessorData.email
      );

      if (!aeInternalAssessor) {
        const newUser: UserDTO = new UserDTO();
        newUser.username = assessorData.email;
        newUser.email = assessorData.email;
        newUser.password = "Test@123";
        newUser.name = assessorData.name;
        newUser.roles = [UserRole.AEStakeholder];
        newUser.countryCode = 91;
        newUser.mobileNumber = assessorData.mobileNumber
          ? Number(assessorData.mobileNumber)
          : null;
        newUser.status = UserStatus.Active;
        newUser.createdBy = "system";
        newUser.defaultPasswordchange = true;

        const result = await this.userService.createUser(newUser);
        aeInternalAssessor = result.data;
      }

      existingProject.aeInternalAssessors = [
        ...existingAssessors,
        assessorData,
      ];

      await this.projectDao.update(id, existingProject);

      return {
        message: "AE Internal Assessor added successfully",
      };
    }

    // If a ScopeDocument is provided and contains a markdown-style scope_document string,
    // convert it to HTML before persisting so clients receive HTML-ready content.
    try {
      if (
        projectData &&
        (projectData as any).ScopeDocument &&
        typeof (projectData as any).ScopeDocument === 'object'
      ) {
        const sdObj = (projectData as any).ScopeDocument as Record<string, unknown>;
        const raw = sdObj['scope_document'] as unknown as string | undefined;
        const converted = this.convertMarkdownToHtml(raw);
        if (converted) {
          (projectData as any).ScopeDocument = {
            ...sdObj,
            scope_document: converted,
          };
        }
      }
    } catch (e) {
      // don't block update on conversion failure
      // eslint-disable-next-line no-console
      console.warn('Failed to convert ScopeDocument to HTML', e);
    }
    await this.projectDao.update(id, projectData);
    return { message: "Project details updated successfully" };
  }

  async updateDeviceQuestionnaireSent(
    projectId: string,
    deviceId: string,
    sentDate: string
  ) {
    const project: any = await this.projectDao.findById(projectId);
    if (!project || !project.device) return;

    const updatedDeviceArray = project.device.map((d: any) =>
      d.id === deviceId ? { ...d, questionnaireSent: sentDate } : d
    );

    // Only update the device array → SAFE
    return this.projectDao.update(projectId, {
      device: updatedDeviceArray,
    });
  }

  @Transactional()
  async deleteProject(id: string): Promise<{ message: string }> {
    // First, retrieve the project to check its current stage and status
    const project = await this.projectDao.findById(id);

    // Check if project exists
    if (!project) {
      throw new Error("Project not found");
    }

    // Check if project is in Pre-scoping stage and has Draft status
    if (project.currentAuditStage !== ProjectAuditStage.PRE_SCOPING) {
      throw new Error(
        "Project cannot be deleted as it has moved to Scoping phase"
      );
    }

    if (project.status !== ProjectStatus.DRAFT) {
      throw new BadRequestException(
        "Only projects with Draft status can be deleted"
      );
    }

    const deleted: boolean = await this.projectDao.delete(id);

    if (deleted) {
      return {
        message: "Project deleted successfully.",
      };
    }

    throw new BadRequestException("Failed to delete project");
  }

  async allProject(options: FilterOptions): Promise<{
    projects: adminProjectResponse[];
    currentPage?: number;
    totalPages?: number;
    totalCount?: number;
    projectStatus?: string;
    projectStage?: string;
    ongoingProjects?: string;
    qsa?: string;
    projectName?: string;
  }> {
    const isPaginated =
      options.limit !== undefined || options.page !== undefined ;

    const limit = options.limit ?? DEFAULT_QUERY_OPTIONS.limit!;
      if (limit >10) {
    console.error("Invalid limit value:", limit);
  return ; // or return [], or throw error
}
    const page = options.page ?? 1;
    const skip = options.skip ?? (page - 1) * limit;

    const filter: any = {};

    if (options.projectName && options.projectName.trim() !== "") {
      filter.projectName = {
        $regex: options.projectName.trim(),
        $options: "i",
      };
    }

    if (options.projectStatus) {
      filter.status = options.projectStatus;
    }

    // Only apply projectStage filter if it's not "All"
    if (options.projectStage && options.projectStage !== "All") {
      filter.currentAuditStage = options.projectStage;
    }

    // Fixed: Query for QSA by matching the ID in the assignedTo array, skip if "All"
    if (options.qsa && options.qsa !== "All") {
      filter["assignedTo.id"] = options.qsa;
    }

    // Fixed: Corrected the date range logic for ongoing projects
    if (options.ongoingProjects === "lastWeek") {
      const now = new Date();
      const lastWeek = new Date();
      lastWeek.setDate(now.getDate() - 7);
      filter.createDtTime = { $gte: lastWeek, $lte: now };
    } else if (options.ongoingProjects === "lastMonth") {
      const now = new Date();
      const lastMonth = new Date();
      lastMonth.setMonth(now.getMonth() - 1);
      filter.createDtTime = { $gte: lastMonth, $lte: now };
    } else if (options.ongoingProjects === "last6Months") {
      const now = new Date();
      const last6Months = new Date();
      last6Months.setMonth(now.getMonth() - 6);
      filter.createDtTime = { $gte: last6Months, $lte: now };
    } else if (options.ongoingProjects) {
      // If a specific date is provided, filter for projects created from that date onwards
      const fromDate = new Date(options.ongoingProjects);
      const now = new Date();
      filter.createDtTime = { $gte: fromDate, $lte: now };
    }

    // Allowed fields for sorting
    const allowedSortFields = [
      "createDtTime",
      "projectName",
      "userName",
      "assignedTo.name",
    ];

    let sortOption: Record<string, 1 | -1> = { createDtTime: -1 }; // default sort

    if (options.sort) {
      try {
        const parsed =
          typeof options.sort === "string"
            ? JSON.parse(options.sort)
            : options.sort;

        const convertedSort: Record<string, 1 | -1> = {};

        Object.keys(parsed).forEach((key) => {
          const sortValue = parsed[key];

          // Skip if key not allowed
          if (!allowedSortFields.includes(key)) return;

          if (sortValue === "asc" || sortValue === 1) {
            convertedSort[key] = 1;
          } else if (sortValue === "desc" || sortValue === -1) {
            convertedSort[key] = -1;
          }
        });

        // Use converted values only if valid
        if (Object.keys(convertedSort).length > 0) {
          sortOption = convertedSort;
        }
      } catch (err) {
        console.error("Invalid sort parameter:", err);
      }
    }

    const mergedOptions: QueryOptions = {
      ...DEFAULT_QUERY_OPTIONS,
      ...options,
      limit: isPaginated ? limit : undefined,
      skip: isPaginated ? skip : undefined,
      sort: sortOption,
    };

    const [projects, totalCount] = await Promise.all([
      this.projectDao.findAllForAdmin(filter, mergedOptions),
      this.projectDao.count(filter),
    ]);

    if (!isPaginated) {
      return { projects };
    }

    const totalPages = Math.ceil(totalCount / limit);

    return {
      projects,
      currentPage: page,
      totalPages,
      totalCount,
    };
  }

  async deleteUserFromProject(
    projectId: string,
    userId: string
  ): Promise<{ success: boolean; message: string }> {
    const deleted: ProjectDTO = await this.projectDao.update(projectId, {
      client: userId,
    });

    if (deleted) {
      return {
        success: true,
        message: "User removed from the project successfully.",
      };
    }
  }

  async addUserToProject(
    projectId: string,
    userId: string
  ): Promise<{ message: string }> {
    const added: ProjectDTO = await this.projectDao.update(projectId, {
      client: userId,
    });

    if (added) {
      return {
        message: "User assigned to the project successfully.",
      };
    }
  }

  async uploadDocuments(projectId: string, ProjectDTO: UploadDocumentDTO) {
    const response = await this.projectDao.update(projectId, ProjectDTO);
    if (response) {
      return {
        success: true,
        message: "Document Uploaded successfully.",
      };
    }
  }

  async getDocuments(projectId: string) {
    return this.projectDao.findById(projectId);
  }

  async getUserDetails(qsaId: string): Promise<UserDTO> {
    const userDetails = await this.userService.findUserById(qsaId);
    if (!userDetails) {
      throw new Error(`Client with ID ${qsaId} not found`);
    }
    return userDetails;
  }

  async getQuestionaireData(questionaireId: string): Promise<QuestionnaireDto> {
    const questionaireData =
      await this.questionaireService.getQuestionnaireById(questionaireId);
    if (!questionaireData) {
      throw new Error(`Questionaire with ID ${questionaireId} not found`);
    }
    return questionaireData;
  }

  async deleteAEInternalAssessor(projectId: string, email: string) {
    const project = await this.projectDao.findById(projectId);

    if (!project) {
      throw new Error("Project not found");
    }

    const assessors = project.aeInternalAssessors || [];

    // Check if assessor exists
    const exists = assessors.some((a) => a.email === email);
    if (!exists) {
      throw new Error("Assessor not found in this project");
    }

    // Remove the assessor by email
    const updatedAssessors = assessors.filter((a) => a.email !== email);

    await this.projectDao.update(projectId, {
      aeInternalAssessors: updatedAssessors,
      updateDtTime: new Date(),
    });

    return {
      success: true,
      message: "AE Internal Assessor deleted successfully",
    };
  }

  async getClientDetails(userId: string): Promise<ClientDTO> {
    const userDetails = await this.clientService.getClientById(userId);
    if (!userDetails) {
      throw new Error(`Client with ID ${userId} not found`);
    }
    return userDetails;
  }
  @Transactional()
  async projectStageChange(projectId: string, stage: ProjectAuditStage) {
    const projectDetails = await this.projectDao.findById(projectId);
    if (!projectDetails) {
      throw new Error(`Project with ID ${projectId} not found`);
    }

    // const userCreate: UserDTO = {
    //   username: projectDetails.auditEntity.pocEmail,
    //   email: projectDetails.auditEntity.pocEmail,
    //   password: await this.passwordHashingService.hashPassword("Test@1234"),
    //   name: projectDetails.auditEntity.pocName,
    //   roles: [UserRole.AEPOC],
    //   countryCode: projectDetails.auditEntity.pocCountryCode,
    //   mobileNumber: projectDetails.auditEntity.pocPhoneNumber,
    //   status: UserStatus.Active,
    //   createdBy: "system",
    //   defaultPasswordchange: true
    // };
    //  const response = await this.userService.createUser(userCreate);

    let projectUpdateDetails: UpdateProjectDto = { __v: projectDetails.__v };
    projectUpdateDetails.currentAuditStage = stage;
    await this.updateProject(projectId, projectUpdateDetails);
  }
  @Transactional()
  async addNewQuestionnaire(projectId: string, questionairId: string) {
    const projectDetails = await this.projectDao.findById(projectId);
    if (!projectDetails) {
      throw new Error(`Project with ID ${projectId} not found`);
    }
    // Need to check questionairId is valid or not once questionair module is made using dummy data right now
    let projectUpdateDetails: UpdateProjectDto = { __v: projectDetails.__v };



    // Update the project with new data
    await this.updateProject(projectId, projectUpdateDetails);
    return { success: true, message: "Successfully Questionair Added." };
  }
  async userResponse(updateDto: userResponseDto): Promise<ProjectDTO> {
    const { questionId, choiceValue  ,projectId} = updateDto;

    const projectDetails = await this.projectDao.findById(projectId);
    if (!projectDetails) {
      throw new Error(`Project with ID ${projectId} not found`);
    }
   

    const updatedScopingQSTRNRData = (projectDetails.scopingQSTRNRData || []).map(
      (questionnaire: QuestionnaireDto) => {
        const questions = questionnaire.questions || [];

        // Check if this questionnaire contains the questionId
        const containsQuestion = questions.some((q) => q._id === questionId);

        if (!containsQuestion) return questionnaire;
        const updatedQuestionnaire: any = {
          ...questionnaire,
          currentQuestionTracker: questionId,
        };

        const updatedQuestions = questions.map((question) => {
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
        });
        return {
          ...updatedQuestionnaire,
          questions: updatedQuestions,
        };
      }
    );

    return await this.projectDao.update(projectDetails.id, {
      scopingQSTRNRData: updatedScopingQSTRNRData,
    });
  }

  async getProjects(
    id: string,
    roleName: string,
    options?: QueryOptions & {
      projectStatus?: string;
      ongoingProjects?: string;
      currentAuditStage?: string;
      projectName?: string;
    }
  ): Promise<{
    projects: ProjectDTO[];
    currentPage?: number;
    totalPages?: number;
    totalCount?: number;
    projectStatus?: string;
  }> {
    const isPaginated =
      options?.limit !== undefined || options?.page !== undefined;

    const limit = options?.limit ?? DEFAULT_QUERY_OPTIONS.limit!;
    const page = options?.page ?? 1;
    const skip = options?.skip ?? (page - 1) * limit;

    const filter: any = {
      assignedTo: {
        $elemMatch: {
          id: id,
          role: roleName,
        },
      },
      status: { $in: [ProjectStatus.COMPLETED, ProjectStatus.InProgress] },
    };
    let sort: any = {};

    if (options?.sort) {
      let parsedSort = options.sort;

      if (typeof parsedSort === "string") {
        try {
          parsedSort = JSON.parse(parsedSort);
        } catch (e) {
          console.error("Invalid sort JSON:", parsedSort);
          parsedSort = {};
        }
      }

      const key = Object.keys(parsedSort)[0];
      const sortValue = String(parsedSort[key]).toLowerCase();
      const direction = sortValue === "desc" || sortValue === "-1" ? -1 : 1;

      sort[key] = direction;
    } else {
      sort = { updateDtTime: -1 };
    }

    if (options?.projectStatus && options.projectStatus !== "All") {
      filter.status = options.projectStatus;
    }
    if (options?.currentAuditStage && options.currentAuditStage !== "All") {
      filter.currentAuditStage = options.currentAuditStage;
    }

    // Add ongoingProjects filter if provided
    if (options?.ongoingProjects) {
      if (options.ongoingProjects === "lastWeek") {
        const now = new Date();
        const lastWeek = new Date();
        lastWeek.setDate(now.getDate() - 7);
        filter.createDtTime = { $gte: lastWeek, $lte: now };
      } else if (options.ongoingProjects === "lastMonth") {
        const now = new Date();
        const lastMonth = new Date();
        lastMonth.setMonth(now.getMonth() - 1);
        filter.createDtTime = { $gte: lastMonth, $lte: now };
      } else if (options.ongoingProjects === "last6Months") {
        const now = new Date();
        const last6Months = new Date();
        last6Months.setMonth(now.getMonth() - 6);
        filter.createDtTime = { $gte: last6Months, $lte: now };
      } else {
        const fromDate = new Date(options.ongoingProjects);
        const now = new Date();
        filter.createDtTime = { $gte: fromDate, $lte: now };
      }
    }

    if (options.projectName && options.projectName.trim() !== "") {
      filter.projectName = {
        $regex: options.projectName.trim(),
        $options: "i",
      };
    }

    const [projects, totalCount] = await Promise.all([
      this.projectDao.find(
        {
          ...filter,
        },
        {
          ...(isPaginated ? { limit, skip } : {}),
          sort: sort,
          select: [
            "projectName",
            "description",
            "status",
            "client",
            "assignedTo",
            "createdByName",
            "createDtTime",
            "currentAuditStage",
            "updateDtTime",
            "aeInternalAssessors",
            "scopingQSTRNR",
            "chatTranscripts",
            "ScopeDocument",
            "scopeDocStatus"
          ],
        }
      ),
      this.projectDao.count(filter),
    ]);

    const totalPages = Math.ceil(totalCount / limit);

    return {
      projects,
      currentPage: page,
      totalPages,
      totalCount,
    };
  }

  async sendTaskEmailToAEPOC(userId: string, recipientEmailId: string) {
    const event = new AssignTaskEvent([userId]);
    await this.outBoxService.publishDomainEvent(event);
  }

  async sendProjectAssignEmail(userId: string, recipientEmailId: string) {
    const event = new CreateProjectEvent([userId]);
    await this.outBoxService.publishDomainEvent(event);
  }


  async sendAepocCreatedEmail(qsaId: string, aepocId: string) {
    const recipientEmailId = aepocId;
    const userId = qsaId;

    // Create the AssignTaskEvent
    const event = new AepocCreated([userId]);

    await this.outBoxService.publishDomainEvent(event);
  }
  async scopingOnboardAEPOC(projectId: string) {
    const projectDetails = await this.projectDao.findById(projectId);
    if (!projectDetails) {
      throw new Error(`Project with ID ${projectId} not found`);
    }
    const aepocData = projectDetails.auditEntity;
    let aepocUser = await this.userService.findUserByEmail(aepocData.pocEmail);
    let isNewUser = false;

    if (!aepocUser) {
      isNewUser = true;
      const newUser: UserDTO = new UserDTO();
      newUser.username = aepocData.pocEmail;
      newUser.email = aepocData.pocEmail;
      newUser.password = "Test@123";
      newUser.name = aepocData.pocName;
      newUser.roles = [UserRole.AEPOC];
      newUser.countryCode = 91;
      newUser.mobileNumber = Number(aepocData.pocPhoneNumber);
      newUser.status = UserStatus.Active;
      newUser.createdBy = "system";
      newUser.defaultPasswordchange = true;
      const result = await this.userService.createUser(newUser);
      aepocUser = result.data;
    }

    const aepocAssignment = {
      id: aepocUser.id,
      name: aepocUser.name,
      role: UserRole.AEPOC,
      email: aepocUser.email,
    };

    // Ensure the AEPOC user is not already assigned to the project
    if (
      !projectDetails.assignedTo.some(
        (entity) => entity.id === aepocUser.id && entity.role === UserRole.AEPOC
      )
    ) {
      projectDetails.assignedTo.push(aepocAssignment);
      await this.projectDao.update(projectId, projectDetails);
    }

    // if (isNewUser) {
    //   await this.sendAepocCreatedEmail(aepocUser.id, aepocData.pocEmail);
    // }
    await this.sendTaskEmailToAEPOC(aepocUser.id, aepocData.pocEmail);
    await this.projectStageChange(projectId, ProjectAuditStage.SCOPING);
    return `Email will be sent to AE POC regarding scoping tasks.`;
  }
  async getProjectById(projectId: string) {
    return await this.projectDao.findById(projectId);
  }

  async getProjectByAELeadership(projectId: string) {
    const project = await this.projectDao.findById(projectId);
    return {
      project,
    };
  }

  async updateProjectDevice(
    id: string,
    projectData: UpdateProjectDto | ProjectDTO
  ): Promise<ProjectUpdateResponseDTO> {
    try {
      await this.projectDao.update(id, projectData);
      return { message: "Project details updated successfully" };
    } catch (error) {
      throw new Error("Error updating project device");
    }
  }

  /**
   * Delete a device from a project by projectId and deviceRefName
   */
  async deleteDeviceFromProject(
    projectId: string,
    deviceRefName: string
  ): Promise<{ message: string }> {
    const deleted = await this.projectDao.deleteDeviceFromProject(
      projectId,
      deviceRefName
    );
    console.log("deleted device", deleted);
    await this.assesmentService.deleteAssessmentsByProjectAndDevice(
      projectId,
      deviceRefName
    );
    if (deleted) {
      return { message: "Device deleted successfully." };
    } else {
      throw new BadRequestException(
        "Device not found or could not be deleted."
      );
    }
  }
  async updateDceDocx(
    id: string,
    newDoc: cdeDocument
  ): Promise<ProjectUpdateResponseDTO> {
    const existingProject = (await this.projectDao.findById(id)) as ProjectDTO;

    const existingDocs = existingProject.cdeDocs || [];

    // Extract base name and extension
    const getFileParts = (filename: string) => {
      const lastDot = filename.lastIndexOf(".");
      if (lastDot === -1) return { base: filename, ext: "" };
      return {
        base: filename.substring(0, lastDot),
        ext: filename.substring(lastDot),
      };
    };

    // Generate unique filename
    const generateUniqueName = (filename: string): string => {
      const { base, ext } = getFileParts(filename);

      let counter = 1;
      let finalName = filename;

      const existingNames = new Set(existingDocs.map((d) => d.fileName));

      while (existingNames.has(finalName)) {
        finalName = `${base} (${counter})${ext}`;
        counter++;
      }

      return finalName;
    };

    // Modify name if conflict exists
    newDoc.fileName = generateUniqueName(newDoc.fileName);

    const updatedCdeDocs = [...existingDocs, newDoc];

    const updatePayload = {
      cdeDocs: updatedCdeDocs as cdeDocument[],
    };

    await this.projectDao.update(id, updatePayload);

    return { message: "Project details updated successfully" };
  }

  async getDceDocs(projectId: string) {
    // Fetch the project by ID
    const project = await this.projectDao.findById(projectId);

    if (!project) {
      throw new Error("Project not found");
    }

    // Return only the cdeDocs array (or an empty array if not present)
    return {
      success: true,
      data: project.cdeDocs ?? [],
    };
  }
  async getScopeDoc(projectId: string) {
    // Fetch the project by ID
    const project = await this.projectDao.findById(projectId);

    if (!project) {
      throw new Error("Project not found");
    }

    // Return only the cdeDocs array (or an empty array if not present)
    return {
      success: true,
      data: project.ScopeDocument ?? "No Scope Document Found",
    };
  }


  async generateReportx(
    cdeDocument: cdeDocx
  ): Promise<ProjectUpdateResponseDTO> {
    const { projectId, fileNames } = cdeDocument;
    const existingProject = (await this.projectDao.findById(
      projectId
    )) as ProjectDTO;

    try {
      // Create FormData to send files to Python service
      const form = new FormData();
      let array = [];
      // Fetch each file from S3 and add to FormData
      for (const fileName of fileNames) {
        try {
          // Get signed URL for download
          const signedUrl = await this.s3Service.getSignedDownloadUrl(
            fileName,
            projectId
          );

          const fileResponse = await fetch(signedUrl);
          if (!fileResponse.ok) {
            throw new Error(
              `Failed to fetch file ${fileName}: ${fileResponse.statusText}`
            );
          }
          array.push(fileResponse.url);
          // Get file buffer
          const fileBuffer = await fileResponse.arrayBuffer();
          const buffer = Buffer.from(fileBuffer);

          // Add file to FormData
          form.append("files", buffer, fileName);
          console.log(`Added file to form: ${fileName}`);
        } catch (error) {
          console.error(`Error processing file ${fileName}:`, error);
          // Continue with other files
        }
      }
      const response = await this.httpService.axiosRef.post(
        "https://pi-audit-app.radpretation.ai/python-model/upload_files",
        { s3_urls: array }
      );

      if (!response.data || !response.data.content_hash) {
        throw new Error("File upload failed - no content hash received");
      }

      const finalReport = await this.httpService.axiosRef.post(
        "https://pi-audit-app.radpretation.ai/python-model/generate_full_report",
        {
          content_hash: response.data.content_hash,
          date: new Date().toISOString().split("T")[0], // Current date in YYYY-MM-DD format
        },
        {
          timeout: 600000, // 10 minutes for report generation
          headers: {
            "Content-Type": "application/json",
            Connection: "keep-alive",
          },
          validateStatus: (status) => status < 500,
        }
      );
      const report = finalReport.data;
      
      if (!existingProject.ScopeDocument) {
        existingProject.ScopeDocument = {};
      }
      // If the report contains a markdown-like scope_document, convert it to HTML
      try {
        if (report && typeof report === 'object' && report.scope_document) {
          const convertedReportHtml = this.convertMarkdownToHtml(
            report.scope_document as unknown as string
          );
          if (convertedReportHtml) {
            (report as any).scope_document = convertedReportHtml;
          }
        }
      } catch (e) {
        // don't block saving if conversion fails
        // eslint-disable-next-line no-console
        console.warn('Failed to convert generated report to HTML', e);
      }

      existingProject.ScopeDocument = report;
      existingProject.scopeDocStatus = "draft";
      await this.projectDao.update(existingProject.id, existingProject);

      return {
        ...finalReport.data,
      } as ProjectUpdateResponseDTO;
    } catch (error) {
      console.error("Error in generateReportx:", error);
    }
  }

  async scopingOnboardAEStakeHolder(
    projectId: string,
    aeStakeHolderData: string[]
  ) {
    const projectDetails = await this.projectDao.findById(projectId);
    if (!projectDetails) {
      throw new Error(`Project with ID ${projectId} not found`);
    }

    for (const email of aeStakeHolderData) {
      const assessorDetails = projectDetails.aeInternalAssessors.find(
        (assessor: any) => assessor.email === email
      );
      let aeStakeHolder = await this.userService.findUserByEmail(email);
      let isNewUser = false;

      if (!aeStakeHolder) {
        isNewUser = true;

        const newUser: UserDTO = new UserDTO();
        newUser.username = assessorDetails.email;
        newUser.email = assessorDetails.email;
        newUser.password = "Test@123";
        newUser.name = assessorDetails.name;
        newUser.roles = [UserRole.AEStakeholder];
        newUser.countryCode = 91;
        newUser.mobileNumber = Number(assessorDetails.mobileNumber);
        newUser.status = UserStatus.Active;
        newUser.createdBy = "system";
        newUser.defaultPasswordchange = true;

        const result = await this.userService.createUser(newUser);
        aeStakeHolder = result.data;
      }

      const aeStakeHolderAssignment = {
        id: aeStakeHolder.id,
        name: aeStakeHolder.name,
        role: UserRole.AEStakeholder,
        email: aeStakeHolder.email,
      };

      const alreadyAssigned = projectDetails.assignedTo.some(
        (entity) =>
          entity.id === aeStakeHolder.id &&
          entity.role === UserRole.AEStakeholder
      );

      if (!alreadyAssigned) {
        projectDetails.assignedTo.push(aeStakeHolderAssignment);
      }

      if (isNewUser) {
        await this.sendAepocCreatedEmail(
          aeStakeHolder.id,
          assessorDetails.email
        );
      }

      await this.sendTaskEmailToAEPOC(aeStakeHolder.id, assessorDetails.email);
    }

    await this.projectDao.update(projectId, projectDetails);
    await this.projectStageChange(projectId, ProjectAuditStage.SCOPING);

    return `Emails have been sent to AE Stakeholders regarding scoping tasks.`;
  }

  async deleteDceDocx(
    projectId: string,
    s3PathToRemove: string
  ): Promise<ProjectUpdateResponseDTO> {
    const existingProject = (await this.projectDao.findById(
      projectId
    )) as ProjectDTO;
    if (!existingProject) {
      throw new Error("Project not found");
    }
    const existingDocs = existingProject.cdeDocs || [];

    const docToRemove = existingDocs.find(
      (doc) => doc.s3Path === s3PathToRemove
    );

    if (!docToRemove) {
      throw new Error(
        "Document with the specified s3Path not found in the project"
      );
    }

    const updatedCdeDocs = existingDocs.filter(
      (doc) => doc.s3Path !== s3PathToRemove
    );
    const updatePayload = {
      cdeDocs: updatedCdeDocs,
    };

    await this.projectDao.update(projectId, updatePayload);
    await this.s3Service.deleteFile(docToRemove.fileName, projectId);

    return {
      message: `Document '${docToRemove.fileName}' deleted from project successfully`,
    };
  }

  async getProjectQuestionaire(projectId: string) {
    const projects = await this.projectDao.findById(projectId);
    return projects.scopingQSTRNRData ?? [];
  }

  async getProjectQuestionairesort(projectId: string, sort?: string) {
    const project = await this.projectDao.findById(projectId);

    // force type so TS stops complaining
    const data: any[] = [...(project?.scopingQSTRNRData ?? [])];

    if (!sort) return data;

    const safeDate = (v: any) => (v ? new Date(v).getTime() : 0);
    const safeString = (v: any) => (v ? String(v).toLowerCase() : "");

    switch (sort) {
      case "name_asc":
        return data.sort((a, b) =>
          safeString(a.title).localeCompare(safeString(b.title))
        );

      case "name_desc":
        return data.sort((a, b) =>
          safeString(b.title).localeCompare(safeString(a.title))
        );

      case "newest":
        return data.sort(
          (a, b) => safeDate(b.createDtTime) - safeDate(a.createDtTime)
        );

      case "oldest":
        return data.sort(
          (a, b) => safeDate(a.createDtTime) - safeDate(b.createDtTime)
        );

      default:
        return data;
    }
  }

  async getProjectDevices(
    projectId: string,
    options?: {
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
      sort?: string | Record<string, any>;
    }
  ) {
    const allowedSortFields = [
      "createDtTime",
      "deviceType",
      "questionnaireTitle",
      "assignedTo.name",
      "assessmentName",
      "deviceRefName",
      "questionnaireSent",
      "selectedAssessor",
    ];
console.log("options*****************",options.selectedAssessor)
    // default sort → newest first
    let sortOption: Record<string, 1 | -1> = { createDtTime: -1 };

    // Parse and validate sorting if provided
    if (options?.sort) {
      try {
        const parsedSort =
          typeof options.sort === "string"
            ? JSON.parse(options.sort)
            : options.sort;

        const validatedSort: Record<string, 1 | -1> = {};

        Object.keys(parsedSort).forEach((key) => {
          const sortValue = parsedSort[key];

          // Skip unapproved fields
          if (!allowedSortFields.includes(key)) return;

          if (sortValue === "asc" || sortValue === 1) {
            validatedSort[key] = 1;
          } else if (sortValue === "desc" || sortValue === -1) {
            validatedSort[key] = -1;
          }
        });

        // Update final sort option only if valid
        if (Object.keys(validatedSort).length > 0) {
          sortOption = validatedSort;
        }
      } catch (err) {
        console.error("Invalid sort JSON:", err);
      }
    }

    // Pass sort to DAO
    const res = await this.projectDao.getPaginatedDevices(projectId, {
      ...options,
      sort: sortOption,
    });

    return res;
  }

  async getDeviceProjects(projectId: string) {
    const projects = await this.projectDao.findById(projectId);
    return projects.device ?? [];
  }

  async getAEProjects(projectId: string) {
    const projects = await this.projectDao.findById(projectId);
    return projects.aeInternalAssessors ?? [];
  }

  async fetchSkipedDocuments(projectId: string) {
    const project: any = await this.projectDao.findById(projectId);

    if (!project) {
      throw new Error("Project not found");
    }
    const questions = project.scopingQSTRNRData[0]?.questions || [];
    const fileUploadGaps = questions.filter(
      (q) =>
        q.type === "file_type" &&
        (!q.userResponse || q.userResponse.trim() === "")
    );

    return fileUploadGaps;
  }

  async isCompletedAllQuestions(projectId: string) {
    const project = await this.projectDao.findById(projectId);

    if (!project) {
      throw new Error("Project not found");
    }

    if (!Array.isArray(project.scopingQSTRNRData)) {
      throw new Error("scopingQSTRNR not found");
    }

    // Create updated array
    const updatedQSTRNR = project.scopingQSTRNRData.map((qstnr: any) => ({
      ...qstnr,
      isCompletedAllQuestions: true,
      currentQuestionTracker: null,
    }));
    await this.projectDao.update(projectId, {
      scopingQSTRNRData: updatedQSTRNR,
    });

    return true;
  }

  async getDeviceFilterLookups(projectId: string) {
    const project: any = await this.projectDao.findById(projectId);

    if (!project || !Array.isArray(project.device)) {
      return {
        assessmentNames: [],
        deviceRefNames: [],
        questionnaireDates: [],
      };
    }

    const devices = project.device;

    const assessmentNames = [
      ...new Set(
        devices
          .map((d) => d.assessorName)
          .filter((v) => typeof v === "string" && v.trim() !== "")
      ),
    ];

    const deviceRefNames = [
      ...new Set(
        devices
          .map((d) => d.deviceRefName)
          .filter((v) => typeof v === "string" && v.trim() !== "")
      ),
    ];

    const questionnaireDates = [
      ...new Set(
        devices
          .map((d) => d.questionnaireSent)
          .filter((v) => v)
          .map((date) => date.split("T")[0])
      ),
    ];

    return {
      assessmentNames,
      deviceRefNames,
      questionnaireDates,
    };
  }

  async storeTranscript(projectId: string, submitTranscriptDto: SubmitTranscriptDTO) {
    const project= await this.projectDao.findById(projectId);
    if (!project) return;

    const existingTranscripts = project.chatTranscripts || [];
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

    const updatedProject = {
      ...project,
      chatTranscripts: updatedTranscripts,
    };

    return this.projectDao.update(projectId, updatedProject);
  }
  
  async publishRoc(projectId: string) {
    const projectDetails = await this.projectDao.findById(projectId);
    if (!projectDetails) {
      throw new Error(`Project with ID ${projectId} not found`);
    }
    projectDetails.rocStatus = "published";
    await this.projectDao.update(projectId, projectDetails);
    return { success: true, message: "ROC published successfully." };
  }

  async updateScopeDocStatus(
    projectId: string,
    status: "pending" | "approved" | "rejected" | "draft"
  ): Promise<{ message: string }> {
    
    const projectDetails = await this.projectDao.findById(projectId);
    if (!projectDetails) {
      throw new Error(`Project with ID ${projectId} not found`);
    }
    projectDetails.scopeDocStatus = status;
    const aepocId = projectDetails.assignedTo.find((assignee) => assignee.role === UserRole.AEPOC)?.id;
    const qsaId = projectDetails.assignedTo.find((assignee) => assignee.role === UserRole.QSA)?.id;

    if (status === "pending" && aepocId) {
      const event = new scopeDocumentSent([aepocId]);
      await this.outBoxService.publishDomainEvent(event);
    }

    if (status === "approved" && qsaId) {
      const event = new scopeDocumentApproved([qsaId]);
      await this.outBoxService.publishDomainEvent(event);
    }

    if (status === "rejected" && qsaId) {
      const event = new scopeDocumentRejected([qsaId]);
      await this.outBoxService.publishDomainEvent(event);
    }
    
    await this.projectDao.update(projectId, projectDetails);
    return { message: "Scope Document status updated successfully." };
}

  async getTranscript(projectId: string, questionnaireId: string) {
    const project = await this.projectDao.findById(projectId);
    if (!project) return;

    const transcript = project.chatTranscripts?.find((t) => t.questionnaireId === questionnaireId);
    return transcript?.transcript;
  }
}
