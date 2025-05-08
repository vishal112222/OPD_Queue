import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "src/core/guards/jwt-auth.guard";
import { PermissionsGuard } from "src/core/guards/permissions.guards";
import { QueryOptions } from "src/core/database/query-options.interface";
import { AuditDTO } from "../dtos/audit.dto";
import { AuditService } from "../service/audit.service";

@Controller("audit-task") // This sets the base route for the controller
export class AuditController {
  constructor(private readonly auditService: AuditService) {}

  @Post("create-audit-task")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async createProject(@Body() auditDTO: AuditDTO){
    return await this.auditService.createAudit(auditDTO);
  }

  @Patch("updateaudit/:id")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async updateProject(
    @Param("id") id: string, 
    @Body() auditDTO: AuditDTO
  ) {
    //return await this.auditService.updateProject(id, auditDTO);
  }

  @Get("all-audit-task")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async allProject(
    @Query() query: Partial<QueryOptions>
  ) {
    return await this.auditService.allProject(query);
  }

  @Get("all-audit-task/:projectid")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async auditById(
    @Param("projectid") projectid: string,
  ) {
    return await this.auditService.allAudit(projectid);
  }

}