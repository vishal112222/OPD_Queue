import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { TenantDAO } from "src/core/dao/base-tenant.dao";
import { Questionnaire } from "../model/questionnaire.model";
import { QuestionnaireDocument } from "../model/questionnaire.model";
import { CreateQuestionnaireDto } from "../dto/questionnaire.dto";

@Injectable()
export class QuestionnaireDao extends TenantDAO<Questionnaire, CreateQuestionnaireDto> {
  constructor(
    @InjectModel(Questionnaire.name) protected readonly model: Model<QuestionnaireDocument>
  ) {
    super(model);
  }

  protected modelToDTO(model: Questionnaire | null): CreateQuestionnaireDto | null {
    if (!model) return null;
    const dto = new CreateQuestionnaireDto();
    dto.id = model._id.toString();
    dto.title = model.title;
    dto.description = model.description;
    dto.complianceType = model.complianceType;
    dto.industrySize = model.industrySize;
    dto.industryType = model.industryType;
    dto.phase = model.phase;
    dto.appID = model.appID;
    dto.isDeleted = model.isDeleted;
    dto.tenantId = model.tenantId;
    dto.createdBy = model.createdBy;
    dto.updatedBy = model.updatedBy;
    dto.createDtTime = model.createDtTime ? model.createDtTime.toISOString() : undefined;
    dto.updateDtTime = model.updateDtTime ? model.updateDtTime.toISOString() : undefined;
    dto.questions = model.questions.map(q => ({
      type: q.type,
      text: q.text,
      choices: q.choices.map(choice => ({ value: choice.value })),
      isEditing: q.isEditing,
      isDeleted: q.isDeleted,
    }));
    return dto;
  }
  
  protected modelToDTOArray(models: Questionnaire[]): CreateQuestionnaireDto[] {
    return models.map(model => this.modelToDTO(model)!);
  }
  
  protected dtoToModel(dto: Partial<CreateQuestionnaireDto>): Partial<Questionnaire> {
    const modelObj: Partial<Questionnaire> = {};
    if (dto.title !== undefined) modelObj.title = dto.title;
    if (dto.description !== undefined) modelObj.description = dto.description;
    if (dto.complianceType !== undefined) modelObj.complianceType = dto.complianceType;
    if (dto.industrySize !== undefined) modelObj.industrySize = dto.industrySize;
    if (dto.industryType !== undefined) modelObj.industryType = dto.industryType;
    if (dto.phase !== undefined) modelObj.phase = dto.phase;
    if (dto.appID !== undefined) modelObj.appID = dto.appID;
    if (dto.isDeleted !== undefined) modelObj.isDeleted = dto.isDeleted;
    // Note: tenantId, createdBy, etc. are usually managed by your system and may be set by middleware
    if (dto.questions !== undefined) {
      modelObj.questions = dto.questions.map(q => ({
        type: q.type,
        text: q.text,
        choices: q.choices.map(choice => ({ value: choice.value })),
        // Set defaults if not provided
        isEditing: q.isEditing ?? false,
        isDeleted: q.isDeleted ?? false,
        branchingLogic: {},
        formBranchingLogic: {},
        alwaysGoTo: null,
        setting: {},
      }));
    }
    return modelObj;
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
