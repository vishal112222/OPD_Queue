import { Body, Controller, Post, Req, UseGuards } from "@nestjs/common";
import { ProjectService } from "../service/project.service";
import { JwtAuthGuard } from "src/core/guards/jwt-auth.guard";
import { PermissionsGuard } from "src/core/guards/permissions.guards";
import { AuthenticatedRequest } from "src/modules/user/customTypes";
import { Project } from "../model/project.model";
import { ProjectDto } from "../dtos/project.dto";
import { Permissions } from "src/core/guards/permissions.guards";

@Controller("project") // This sets the base route for the controller
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  @Permissions("ProjectManagement")
  @Post("createproject")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async createProject(@Body() projectDto: ProjectDto,@Req() request: AuthenticatedRequest): Promise<Project> {
    
    return await this.projectService.createProject(projectDto,request);
  }
}