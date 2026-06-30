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
import { DoctorService } from "../services/doctor.service";
import { CreateDoctorDto, UpdateDoctorDto } from "../dtos/doctor.dto";
import { JwtAuthGuard } from "src/core/guards/jwt-auth.guard";
import { RolesGuard } from "src/core/guards/roles.guard";
import { Roles } from "src/core/guards/roles.decorator";
import { UserRole } from "@prisma/client";

@Controller("doctors")
@UseGuards(JwtAuthGuard, RolesGuard)
export class DoctorController {
  constructor(private readonly doctorService: DoctorService) {}

  @Post()
  @Roles(UserRole.SUPER_ADMIN)
  create(@Body() dto: CreateDoctorDto, @Request() req) {
    return this.doctorService.create(dto, req.user?.id);
  }

  @Get()
  @Roles(UserRole.SUPER_ADMIN, UserRole.DOCTOR)
  findAll() {
    return this.doctorService.findAll(true);
  }

  @Get("statistics")
  @Roles(UserRole.SUPER_ADMIN)
  getStatistics() {
    return this.doctorService.getQueueStatistics();
  }

  @Get(":id")
  @Roles(UserRole.SUPER_ADMIN, UserRole.DOCTOR)
  findById(@Param("id") id: string) {
    return this.doctorService.findById(id);
  }

  @Patch(":id")
  @Roles(UserRole.SUPER_ADMIN)
  update(@Param("id") id: string, @Body() dto: UpdateDoctorDto) {
    return this.doctorService.update(id, dto);
  }
}
