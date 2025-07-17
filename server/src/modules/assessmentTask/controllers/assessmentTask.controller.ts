import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "src/core/guards/jwt-auth.guard";
import { PermissionsGuard } from "src/core/guards/permissions.guards";
import { AssessmentTaskDTO, EvidenceDto } from "../dtos/assessmentTask.dto";
import { AssessmentTaskService } from "../service/assessmentTask.service";
import { userResponseDto } from "src/modules/project/dtos/updateProject.dto";
import { EvaluateDto } from "src/modules/questionaire/dto/EvaluateDto.dto";

@Controller("assesment-task") // This sets the base route for the controller
export class AssessmentTaskController {
  constructor(private readonly assesmentService: AssessmentTaskService) {}

  @Post("create-assesment-task")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async createProject(@Body() assesmentDTO: AssessmentTaskDTO){
    return await this.assesmentService.createAssesment(assesmentDTO);
  }

  @Patch("updateassesment/:id")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async updateProject(
    @Param("id") id: string, 
    @Body() assesmentDTO: AssessmentTaskDTO
  ) {
    //return await this.assesmentService.updateProject(id, assesmentDTO);
  }

  @Get("all-assesment-task/:projectid")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async assesmentById(
    @Param("projectid") projectid: string,
  ) {
    return await this.assesmentService.allAssesment(projectid);
  }

  @Get("assesment-task-AEStakeholder/:projectid/:primaryAEStakeholder")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async assesmentByAEStakeholderId(
    @Param("projectid") projectid: string,
    @Param("primaryAEStakeholder") AEStakeholder: string,
  ) {
    return await this.assesmentService.allAssesmentbyAEStakeholder(projectid,AEStakeholder);
  }

  @Patch("userresponse")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async updateChoiceSelection(
    @Body() updateDto: userResponseDto
  ): Promise<AssessmentTaskDTO> {
    return await this.assesmentService.userResponse(updateDto);
  }

  @Post("Submit-response/:projectid/:assessmentid")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async update(
    @Param("projectid") projectId: string,
    @Param("assessmentid") assesmentId: string
  ): Promise<{status:boolean,message:string}> {
    return await this.assesmentService.submitResponseRoc(projectId,assesmentId);
  }

  @Post('evaluate')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
    async evaluate(@Body() evaluateDto: EvaluateDto) {
      const nextQuestion = await this.assesmentService.evaluateLogicTree(evaluateDto);
      return { data: nextQuestion };
  }
}