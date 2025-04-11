import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Query, UseGuards } from "@nestjs/common";
import { QuestionnaireService } from "../services/questionnaire.service";
import { JwtAuthGuard } from "src/core/guards/jwt-auth.guard";
import { PermissionsGuard, Permissions } from "src/core/guards/permissions.guards";
import { CreateQuestionnaireDto, QuestionDto } from "../dto/questionnaire.dto";
import { QstnrQueryOptions } from "../Query Interface/QstnrQuery.interface";
import { IsMongoId, IsObject } from "class-validator";
export class EvaluateDto {
  @IsMongoId()
  questionnaireId: string;

  @IsObject()
  responses: Record<string, any>;

  @IsMongoId()
  currentQuestionId: string;
}

@Controller("questionnaires")
export class QuestionnaireController {
  constructor(private readonly questionnaireService: QuestionnaireService) {}
  @Permissions("Questionnaire")
  @Post('evaluate')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
    async evaluate(@Body() evaluateDto: EvaluateDto) {
      const nextQuestion = await this.questionnaireService.evaluateLogicTree(evaluateDto);
      return { data: nextQuestion };
  }

  @Permissions("Questionnaire")
  @Post("createquestionnaire")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async createQuestionnaire(
    @Body() createQuestionnaireDto: CreateQuestionnaireDto
  ): Promise<CreateQuestionnaireDto> {
    return await this.questionnaireService.createQuestionnaire(createQuestionnaireDto);
  }

  @Permissions("Questionnaire")
  @Patch("updatequestionnaire/:id")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async updateQuestionnaire(
    @Param("id") id: string, 
    @Body() updateData: Partial<CreateQuestionnaireDto>
  ): Promise<CreateQuestionnaireDto> {
    return await this.questionnaireService.updateQuestionnaire(id, updateData);
  }

  @Permissions("Questionnaire")
  @Delete("deletequestionnaire/:id")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async deleteQuestionnaire(
    @Param("id") id: string
  ): Promise<{ success: boolean; message: string }> {
    return await this.questionnaireService.deleteQuestionnaire(id);
  }

  @Permissions("Questionnaire")
  @Get("all-questionnaire")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async allQuestionnaire(
    @Query() query: Partial<QstnrQueryOptions>
  ): Promise<CreateQuestionnaireDto[]> {
    return await this.questionnaireService.allQuestionnaires(query);
  }

  @Permissions("Questionnaire")
  @Get('phase/scoping')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
    async getScopingQuestionnaires(): Promise<CreateQuestionnaireDto[]> {
      return this.questionnaireService.getScopingQuestionnaires();
    }

  @Permissions("Questionnaire")
  @Post("duplicate/:id")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async duplicateQuestionnaire(
    @Param("id") id: string
  ): Promise<CreateQuestionnaireDto> {
    return await this.questionnaireService.duplicateQuestionnaire(id);
  }

  @Permissions("Questionnaire")
  @Get(":id")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async getQuestionnaireById(
    @Param("id") id: string
  ): Promise<CreateQuestionnaireDto> {
    return await this.questionnaireService.getQuestionnaireById(id);
  }

  @Permissions("Questionnaire")
  @Post(":id/questions")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async upsertQuestions(
    @Param("id") id: string,
    @Body() questions: Partial<QuestionDto>[]
  ): Promise<CreateQuestionnaireDto> {
    return await this.questionnaireService.upsertQuestions(id, questions);
  }

  @Permissions("Questionnaire")
  @Post(':id/evaluate')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async evaluateQuestionnaire(
    @Param('id') id: string,
    @Body() body: { responses: Record<string, string[]>; nextQuestionId: string }
  ) {
  const question = await this.questionnaireService.evaluate(id, body.nextQuestionId);
  return { data: question };
  }

  @Permissions("Questionnaire")
  @Delete(':questionnaireId/delete/:questionId')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async deleteQuestionFromQuestionnaire(
  @Param('questionnaireId') questionnaireId: string,
  @Param('questionId') questionId: string,
  ) {
  return this.questionnaireService.deleteQuestionFromQuestionnaire(questionnaireId, questionId);
  }

  @Permissions("Questionnaire")
  @Post(':questionnaireId/duplicate/:questionId')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async duplicateQuestion(
  @Param('questionnaireId') questionnaireId: string,
  @Param('questionId') questionId: string,
  ) {
  return await this.questionnaireService.duplicateQuestion(questionnaireId, questionId);
  }

  @Permissions("Questionnaire")
  @Post(':id/publish')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async publishQuestionnaire(
  @Param('id') id: string,
  @Body() questions: Partial<QuestionDto>[]
  ) {
  return this.questionnaireService.publishQuestionnaire(id,{ questions });
}
}
