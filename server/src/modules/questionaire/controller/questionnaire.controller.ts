import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from "@nestjs/common";
import { QuestionnaireService } from "../services/questionnaire.service";
import { JwtAuthGuard } from "src/core/guards/jwt-auth.guard";
import { PermissionsGuard, Permissions } from "src/core/guards/permissions.guards";
import { CreateQuestionnaireDto } from "../dto/questionnaire.dto";
import { QueryOptions } from "src/core/database/query-options.interface";
import { Questionnaire } from "../model/questionnaire.model";

@Controller("questionnaires")
export class QuestionnaireController {
  constructor(private readonly questionnaireService: QuestionnaireService) {}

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
    @Query() query: Partial<QueryOptions>
  ): Promise<CreateQuestionnaireDto[]> {
    return await this.questionnaireService.allQuestionnaires(query);
  }

  @Permissions("Questionnaire")
  @Patch("add-questions/:id")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async addQuestions(
    @Param("id") id: string,
    @Body() addQuestionsDto: { questions: CreateQuestionnaireDto["questions"] }
  ): Promise<CreateQuestionnaireDto> {
    return await this.questionnaireService.addQuestions(id, addQuestionsDto.questions);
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
}
