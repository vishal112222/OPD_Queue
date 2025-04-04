import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { QuestionnaireDao } from '../Dao/questionnaire.dao';
import { BaseService } from 'src/core/service/base.service';
import { CreateQuestionnaireDto, AddQuestionsDto, QuestionDto } from '../dto/questionnaire.dto';
import { Connection, Types } from 'mongoose';
import { InjectConnection } from '@nestjs/mongoose';
import { DEFAULT_QUERY_OPTIONS, QueryOptions } from 'src/core/database/query-options.interface';
import { buildQuestionnaireFilters } from '../Query Interface/QstnrQuery.interface';

@Injectable()
export class QuestionnaireService extends BaseService {
  constructor(
    @InjectConnection() connection: Connection,
    private readonly questionnaireDao: QuestionnaireDao,
  ) {
    super(connection);
  }

  async createQuestionnaire(createQuestionnaireDto: CreateQuestionnaireDto): Promise<CreateQuestionnaireDto> {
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
  
    const filter = buildQuestionnaireFilters(options);

    return await this.questionnaireDao.find(filter, mergedOptions);
    }

    async getScopingQuestionnaires(): Promise<CreateQuestionnaireDto[]> {
      return this.questionnaireDao.find({ phase: 'Scoping', isDeleted:false });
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
    const duplicateDto: CreateQuestionnaireDto = { ...doc, title: doc.title + '-copy' };
    return await this.questionnaireDao.create(duplicateDto);
  }

  async upsertQuestions(
    id: string,
    questions: Partial<QuestionDto>[]
  ): Promise<CreateQuestionnaireDto> {
    const existingDto = await this.questionnaireDao.findById(id);
    if (!existingDto) {
      throw new NotFoundException(`Questionnaire with ID "${id}" not found`);
    }
  
    const updatedQuestions = [...existingDto.questions];
  
    for (const incoming of questions) {
      const index = updatedQuestions.findIndex(q => q._id === incoming._id);
  
      if (index >= 0) {
        updatedQuestions[index] = {
          ...updatedQuestions[index],
          ...incoming,
          _id: updatedQuestions[index]._id,
        };
      } else {
        updatedQuestions.push({
          _id: incoming._id && Types.ObjectId.isValid(incoming._id)
            ? incoming._id.toString()
            : new Types.ObjectId().toString(),
          questionnaireId: incoming.questionnaireId ?? id,
          type: incoming.type,
          text: incoming.text ?? "No text provided",
          choices: Array.isArray(incoming.choices)
            ? incoming.choices.map(choice => ({ value: choice.value }))
            : [],
          isEditing: incoming.isEditing ?? false,
          isDeleted: incoming.isDeleted ?? false,
          requirements: incoming.requirements ?? null,
          subRequirements: incoming.subRequirements ?? null,
          subControl: incoming.subControl ?? null,
          alwaysGoTo: incoming.alwaysGoTo && Types.ObjectId.isValid(incoming.alwaysGoTo)
            ? incoming.alwaysGoTo.toString()
            : undefined,
          setting: incoming.setting ?? {},
          branchingLogic: incoming.branchingLogic ?? [],
          formBranchingLogic: incoming.formBranchingLogic ?? [],
        });
      }
    }
  
    return await this.questionnaireDao.update(id, { questions: updatedQuestions, isPublished: false });
  }

  async evaluate(questionnaireId: string, nextQuestionId: string): Promise<QuestionDto | null> {
    const questionnaire = await this.questionnaireDao.findById(questionnaireId);
    if (!questionnaire) {
      throw new NotFoundException(`Questionnaire with ID "${questionnaireId}" not found`);
    }
  
    const nextQuestion = questionnaire.questions.find(q => q._id === nextQuestionId);
    if (!nextQuestion) {
      throw new NotFoundException(`Question with ID "${nextQuestionId}" not found`);
    }
  
    return nextQuestion;
  }

  async deleteQuestionFromQuestionnaire(questionnaireId: string, questionId: string): Promise<CreateQuestionnaireDto> {
    const existingDto = await this.questionnaireDao.findById(questionnaireId);
    
    if (!existingDto) {
        throw new NotFoundException(`Questionnaire with ID "${questionnaireId}" not found`);
    }
    existingDto.questions = existingDto.questions.filter(q => q._id.toString() !== questionId);
    const updatedDto = await this.questionnaireDao.update(questionnaireId, { questions: existingDto.questions });

    return {
        ...updatedDto,
        createDtTime: new Date(updatedDto.createDtTime).toISOString(),
    };
}

  async duplicateQuestion(questionnaireId: string, questionId: string): Promise<CreateQuestionnaireDto> {
    const questionnaire = await this.questionnaireDao.findById(questionnaireId);
    if (!questionnaire) throw new NotFoundException('Questionnaire not found');
  
    const questionToDuplicate = questionnaire.questions.find(q => q._id.toString() === questionId);
    if (!questionToDuplicate) throw new NotFoundException('Question not found');
  
    const duplicatedQuestion = {
      ...questionToDuplicate,
      _id: new Types.ObjectId().toString(), // new unique ID
      text: `${questionToDuplicate.text}-copy`,
      isDeleted: false,
    };
    questionnaire.questions.push(duplicatedQuestion);
    const updated = await this.questionnaireDao.update(questionnaireId, {
      questions: questionnaire.questions,
      updateDtTime: new Date().toISOString(),
    });
  
    return updated;
  }

  async publishQuestionnaire(
    id: string,
    body: { questions: Partial<QuestionDto>[] }
  ): Promise<CreateQuestionnaireDto> {
    const { questions } = body;
  
    await this.upsertQuestions(id, questions);
  
    const existingQstnr = await this.questionnaireDao.findById(id);
    if (!existingQstnr) {
      throw new NotFoundException(`Questionnaire with ID "${id}" not found`);
    }
  
    return this.questionnaireDao.update(id, {
      ...existingQstnr,
      isPublished: true,
    });
  }
}
