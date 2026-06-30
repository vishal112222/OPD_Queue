import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseGuards,
  Request,
  BadRequestException,
} from "@nestjs/common";
import { QueueService } from "../services/queue.service";
import {
  JoinQueueDto,
  DoctorQueueActionDto,
  CompleteConsultationDto,
} from "../../triage/dtos/triage.dto";
import { JwtAuthGuard } from "src/core/guards/jwt-auth.guard";
import { RolesGuard } from "src/core/guards/roles.guard";
import { Roles } from "src/core/guards/roles.decorator";
import { UserRole } from "@prisma/client";

@Controller("queues")
export class QueueController {
  constructor(private readonly queueService: QueueService) {}

  @Post("join")
  join(@Body() dto: JoinQueueDto) {
    return this.queueService.joinQueue(dto.visitId, dto.departmentId, dto.doctorId);
  }

  @Post("call-next")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.DOCTOR)
  async callNext(@Body() dto: DoctorQueueActionDto, @Request() req) {
    await this.queueService.verifyDoctorAccess(
      dto.doctorId,
      req.user?.doctorId,
      req.user?.role,
    );
    return this.queueService.callNext(dto.doctorId, req.user?.id);
  }

  @Post("no-show")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.DOCTOR)
  async noShow(@Body() dto: DoctorQueueActionDto, @Request() req) {
    await this.queueService.verifyDoctorAccess(
      dto.doctorId,
      req.user?.doctorId,
      req.user?.role,
    );
    if (!dto.visitId) {
      throw new BadRequestException("visitId is required");
    }
    return this.queueService.markNoShow(dto.doctorId, dto.visitId, req.user?.id);
  }

  @Post("start-consultation")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.DOCTOR)
  async startConsultation(@Body() dto: DoctorQueueActionDto, @Request() req) {
    await this.queueService.verifyDoctorAccess(
      dto.doctorId,
      req.user?.doctorId,
      req.user?.role,
    );
    if (!dto.visitId) {
      throw new BadRequestException("visitId is required");
    }
    return this.queueService.startConsultation(
      dto.doctorId,
      dto.visitId,
      req.user?.id,
    );
  }

  @Post("complete")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.DOCTOR)
  async complete(@Body() dto: CompleteConsultationDto, @Request() req) {
    await this.queueService.verifyDoctorAccess(
      dto.doctorId,
      req.user?.doctorId,
      req.user?.role,
    );
    return this.queueService.completeConsultation(
      dto.doctorId,
      dto.visitId,
      dto.notes,
      req.user?.id,
    );
  }

  @Get("doctor/:doctorId")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.DOCTOR, UserRole.SUPER_ADMIN)
  async getDoctorQueue(@Param("doctorId") doctorId: string, @Request() req) {
    await this.queueService.verifyDoctorAccess(
      doctorId,
      req.user?.doctorId,
      req.user?.role,
    );
    return this.queueService.getDoctorQueue(doctorId);
  }
}
