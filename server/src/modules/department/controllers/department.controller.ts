import {
  Controller,
  Post,
  Get,
  Patch,
  Body,
  Param,
  UseGuards,
  Request,
} from "@nestjs/common";
import { DepartmentService } from "../services/department.service";
import { CreateDepartmentDto, UpdateDepartmentDto } from "../dtos/department.dto";
import { JwtAuthGuard } from "src/core/guards/jwt-auth.guard";
import { RolesGuard } from "src/core/guards/roles.guard";
import { Roles } from "src/core/guards/roles.decorator";
import { UserRole } from "@prisma/client";

@Controller("departments")
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)
export class DepartmentController {
  constructor(private readonly departmentService: DepartmentService) {}

  @Post()
  create(@Body() dto: CreateDepartmentDto, @Request() req) {
    return this.departmentService.create(dto, req.user?.id);
  }

  @Get()
  findAll() {
    return this.departmentService.findAll(true);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() dto: UpdateDepartmentDto) {
    return this.departmentService.update(id, dto);
  }
}
