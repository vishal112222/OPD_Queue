import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { TenantDAO } from "src/core/dao/base-tenant.dao";
import { Questionnaire, QuestionnaireDocument } from "../model/questionnaire.model";
import { QuestionType } from "../model/Question.type";
import { CreateQuestionnaireDto, QuestionDto } from "../dto/questionnaire.dto";


@Injectable()
export class QuestionnaireDao extends TenantDAO<Questionnaire, CreateQuestionnaireDto> {
  
  constructor(
    @InjectModel(Questionnaire.name) protected readonly model: Model<QuestionnaireDocument>
  ) {
    super(model);
  }

  protected modelToDTO(model: Questionnaire): CreateQuestionnaireDto { 
    const dto: CreateQuestionnaireDto = { 
        _id: model?._id?.toString() || undefined,
        title: model.title,
        description: model.description,
        complianceType: model.complianceType,
        industrySize: model.industrySize,
        industryType: model.industryType,
        phase: model.phase,
        isDeleted: model.isDeleted,
        tenantId: model?.tenantId || "",
        createdBy: model?.createdBy || "",
        updatedBy: model?.updatedBy || "",
        createDtTime: model?.createDtTime ? new Date(model.createDtTime).toISOString() : undefined,
        updateDtTime: model?.updateDtTime ? new Date(model.updateDtTime).toISOString() : undefined,
        questions: Array.isArray(model?.questions)
      ? model.questions.map(q => ({
          _id: q?._id?.toString() || new Types.ObjectId().toString(), // Ensure _id exists
          questionnaireId: model?._id?.toString() || "",
          type: (q?.type as QuestionType) || QuestionType.MULTIPLE_CHOICE,
          text: q?.text || "",
          choices: Array.isArray(q?.choices) ? q.choices.map(choice => ({ value: choice?.value || "" })) : [],
          isEditing: q?.isEditing ?? false,
          isDeleted: q?.isDeleted ?? false,
          requirements: q?.requirements || null,
          subRequirements: q?.subRequirements || null,
          subControl: q?.subControl || null,
          alwaysGoTo: q?.alwaysGoTo?.toString() || "", // Ensure alwaysGoTo exists
          setting: q?.setting || {},
          branchingLogic: q?.branchingLogic || [],
          formBranchingLogic: q?.formBranchingLogic || [],
        }))
      : [],
    };

    return dto;
}

  
  
  protected modelToDTOArray(models: Questionnaire[]): CreateQuestionnaireDto[] {
    return models.map(model => this.modelToDTO(model)!);
  }
  
  protected dtoToModel(
    input: Partial<CreateQuestionnaireDto> | QuestionDto[]
  ): Partial<Questionnaire> {
    const dto: Partial<CreateQuestionnaireDto> = Array.isArray(input)
      ? { questions: input as QuestionDto[] }
      : input;
  
    const modelObj: Partial<Questionnaire> = {};
  
    if (dto.title !== undefined) modelObj.title = dto.title;
    if (dto.description !== undefined) modelObj.description = dto.description;
    if (dto.complianceType !== undefined) modelObj.complianceType = dto.complianceType;
    if (dto.industrySize !== undefined) modelObj.industrySize = dto.industrySize;
    if (dto.industryType !== undefined) modelObj.industryType = dto.industryType;
    if (dto.phase !== undefined) modelObj.phase = dto.phase;
    if (dto.appID !== undefined) modelObj.appID = dto.appID;
    if (dto.isDeleted !== undefined) modelObj.isDeleted = dto.isDeleted;
  
  
    if (dto.questions && Array.isArray(dto.questions)) {
      modelObj.questions = dto.questions
        .filter(q => q !== null && q !== undefined)
        .map((q, index) => ({
          _id: q._id && Types.ObjectId.isValid(q._id)
            ? new Types.ObjectId(q._id.toString())
            : new Types.ObjectId(),
          questionnaireId: q.questionnaireId || "",
          type: q.type,
          text: q.text ?? "No text provided",
          choices: Array.isArray(q.choices)
            ? q.choices.map(choice => ({ value: choice.value }))
            : [],
          isEditing: q.isEditing ?? false,
          isDeleted: q.isDeleted ?? false,
          requirements: q.requirements ?? null,
          subRequirements: q.subRequirements ?? null,
          subControl: q.subControl ?? null,
          alwaysGoTo: q.alwaysGoTo && Types.ObjectId.isValid(q.alwaysGoTo)
            ? new Types.ObjectId(q.alwaysGoTo.toString())
            : undefined,
          setting: q.setting ?? {},
          branchingLogic: q.branchingLogic ?? [],
          formBranchingLogic: q.formBranchingLogic ?? [],
        }));
    } else {
      modelObj.questions = [];
    }
  
    return modelObj;
  }
  async removeQuestion(questionnaireId: string, questionId: string): Promise<CreateQuestionnaireDto> {
    const updateResult = await this.model.findByIdAndUpdate(
      questionnaireId,
      {
        $pull: { questions: { _id: new Types.ObjectId(questionId) } },
      },
      { new: true }
    );
  
    if (!updateResult) {
      throw new NotFoundException('Questionnaire not found');
    }
  
    return this.modelToDTO(updateResult);
  }
  
  protected isTenantEntity(): boolean {
    return true;
  }
  
  protected isSharedEntity(): boolean {
    return false;
  }
  
  protected isSystemEntity(): boolean {
    return false;
  }
}
