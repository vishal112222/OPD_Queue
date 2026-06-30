import {
  Injectable,
  NotFoundException,
  ConflictException,
} from "@nestjs/common";
import { PrismaService } from "src/core/database/prisma.service";
import { UserService } from "src/modules/user/services/user.service";
import { AuditLogService } from "src/modules/audit/services/audit-log.service";
import { CreateDoctorDto, UpdateDoctorDto } from "../dtos/doctor.dto";
import { AuditAction, UserRole } from "@prisma/client";

@Injectable()
export class DoctorService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly userService: UserService,
    private readonly auditLogService: AuditLogService,
  ) {}

  async create(dto: CreateDoctorDto, adminUserId?: string) {
    const existing = await this.prisma.doctor.findUnique({
      where: { doctorCode: dto.doctorCode },
    });
    if (existing) {
      throw new ConflictException("Doctor code already exists");
    }

    const user = await this.userService.createUser({
      name: dto.name,
      email: dto.email,
      password: dto.password,
      role: UserRole.DOCTOR,
      isActive: true,
    });

    const doctor = await this.prisma.doctor.create({
      data: {
        userId: user.id,
        departmentId: dto.departmentId,
        doctorCode: dto.doctorCode,
        roomNumber: dto.roomNumber,
        maxQueueSize: dto.maxQueueSize ?? 50,
      },
      include: {
        user: { select: { id: true, name: true, email: true, isActive: true } },
        department: true,
      },
    });

    await this.auditLogService.log({
      userId: adminUserId,
      action: AuditAction.DOCTOR_CREATED,
      entityType: "Doctor",
      entityId: doctor.id,
      metadata: { doctorCode: doctor.doctorCode, name: dto.name },
    });

    return doctor;
  }

  async findAll(includeInactive = false) {
    return this.prisma.doctor.findMany({
      where: includeInactive
        ? {}
        : { user: { isActive: true }, isAvailable: true },
      include: {
        user: { select: { id: true, name: true, email: true, isActive: true } },
        department: true,
      },
      orderBy: { doctorCode: "asc" },
    });
  }

  async findById(id: string) {
    const doctor = await this.prisma.doctor.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, name: true, email: true, isActive: true } },
        department: true,
      },
    });
    if (!doctor) throw new NotFoundException("Doctor not found");
    return doctor;
  }

  async update(id: string, dto: UpdateDoctorDto) {
    const doctor = await this.findById(id);

    if (dto.name) {
      await this.userService.updateUser(doctor.userId, { name: dto.name });
    }
    if (dto.isActive !== undefined) {
      await this.userService.updateUser(doctor.userId, { isActive: dto.isActive });
    }

    return this.prisma.doctor.update({
      where: { id },
      data: {
        ...(dto.departmentId !== undefined && { departmentId: dto.departmentId }),
        ...(dto.roomNumber !== undefined && { roomNumber: dto.roomNumber }),
        ...(dto.isAvailable !== undefined && { isAvailable: dto.isAvailable }),
        ...(dto.maxQueueSize !== undefined && { maxQueueSize: dto.maxQueueSize }),
      },
      include: {
        user: { select: { id: true, name: true, email: true, isActive: true } },
        department: true,
      },
    });
  }

  async getQueueStatistics() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const doctors = await this.prisma.doctor.findMany({
      include: {
        user: { select: { name: true } },
        department: { select: { name: true } },
        doctorQueues: {
          where: { queueDate: today },
          include: {
            entries: {
              where: {
                status: { in: ["WAITING", "CALLED", "IN_PROGRESS"] },
              },
            },
          },
        },
      },
    });

    return doctors.map((d) => ({
      doctorId: d.id,
      doctorName: d.user.name,
      department: d.department.name,
      roomNumber: d.roomNumber,
      activeQueueCount: d.doctorQueues[0]?.entries.length ?? 0,
      currentToken: d.doctorQueues[0]?.currentToken ?? 0,
    }));
  }
}
