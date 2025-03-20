import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { QuestionnaireDao } from '../Dao/questionnaire.dao';
import { BaseService } from 'src/core/service/base.service';
import { CreateQuestionnaireDto, AddQuestionsDto, QuestionDto } from '../dto/questionnaire.dto';
import { Connection, Types } from 'mongoose';
import { InjectConnection } from '@nestjs/mongoose';
import { DEFAULT_QUERY_OPTIONS, QueryOptions } from 'src/core/database/query-options.interface';
import { QuestionType } from '../model/Question.type';

@Injectable()
export class QuestionnaireService extends BaseService {
  constructor(
    @InjectConnection() connection: Connection,
    private readonly questionnaireDao: QuestionnaireDao,
  ) {
    super(connection);
  }

  async createQuestionnaire(createQuestionnaireDto: CreateQuestionnaireDto): Promise<CreateQuestionnaireDto> {
    // Directly call the DAO create method, which returns the DTO.
    return await this.questionnaireDao.create(createQuestionnaireDto);
  }

  async updateQuestionnaire(id: string, updateData: Partial<CreateQuestionnaireDto>): Promise<CreateQuestionnaireDto> {
    return await this.questionnaireDao.update(id, updateData);
  }

  async deleteQuestionnaire(id: string): Promise<{ success: boolean; message: string }> {
    const deleted: CreateQuestionnaireDto = await this.questionnaireDao.update(id, { isDeleted: true });
    if (deleted) {
      return {
        success: true,
        message: "Questionnaire deleted successfully.",
      };
    }
    throw new NotFoundException(`Questionnaire with ID "${id}" not found`);
  }

  async allQuestionnaires(options: QueryOptions): Promise<CreateQuestionnaireDto[]> {
    const mergedOptions: QueryOptions = {
      ...DEFAULT_QUERY_OPTIONS,
      ...options,
      skip: options.skip ?? ((options.page ? options.page - 1 : 0) * (options.limit ?? DEFAULT_QUERY_OPTIONS.limit!)),
    };
  
    const filter = { isDeleted: false }; // Ensure we only fetch non-deleted questionnaires
  
    return await this.questionnaireDao.find(filter, mergedOptions);
    }

  async getQuestionnaireById(id: string): Promise<CreateQuestionnaireDto> {
    const dto = await this.questionnaireDao.findById(id);
    if (!dto) {
      throw new NotFoundException(`Questionnaire with ID "${id}" not found`);
    }
    return dto;
  }

  async duplicateQuestionnaire(id: string): Promise<CreateQuestionnaireDto> {
    const doc = await this.questionnaireDao.findById(id);
    if (!doc) {
      throw new NotFoundException(`Questionnaire with ID "${id}" not found`);
    }
    const duplicateDto: CreateQuestionnaireDto = { ...doc, title: doc.title + '_copy' };
    return await this.questionnaireDao.create(duplicateDto);
  }

  async addQuestions(id: string, questions: Partial<QuestionDto>[]): Promise<CreateQuestionnaireDto> {
    const existingDto = await this.getQuestionnaireById(id);
  
    const newQuestions: QuestionDto[] = questions.map(q => ({
      _id: new Types.ObjectId().toString(),
      questionnaireId: id,
      type: q.type ?? QuestionType.MULTIPLE_CHOICE, // Ensure 'type' is always set
      text: q.text ?? "No text provided",
      choices: q.choices?.map(choice => ({ value: choice.value })) ?? [],
      isEditing: q.isEditing ?? false,
      isDeleted: q.isDeleted ?? false,
      alwaysGoTo: q.alwaysGoTo ? q.alwaysGoTo.toString() : undefined,
      setting: q.setting ?? {},
      requirements: q.requirements ?? null,
      subRequirements: q.subRequirements ?? null,
      subControl: q.subControl ?? null,
    }));
  
    return await this.updateQuestionnaire(id, {
      questions: [...existingDto.questions, ...newQuestions] as QuestionDto[],
    });
  }
}
