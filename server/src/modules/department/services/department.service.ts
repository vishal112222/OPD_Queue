import { ConflictException, Injectable } from "@nestjs/common";
import { PrismaService } from "src/core/database/prisma.service";
import { CreateDepartmentDto, UpdateDepartmentDto } from "../dtos/department.dto";
import { AuditLogService } from "src/modules/audit/services/audit-log.service";
import { AuditAction } from "@prisma/client";

@Injectable()
export class DepartmentService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogService: AuditLogService,
  ) {}

async create(dto: CreateDepartmentDto, userId?: string) {
  const code = dto.code.toUpperCase();

  const existing = await this.prisma.department.findUnique({
    where: { code },
  });

  if (existing) {
    throw new ConflictException(
      `Department code '${code}' already exists`,
    );
  }

  const department = await this.prisma.department.create({
    data: {
      name: dto.name,
      code,
    },
  });

  await this.auditLogService.log({
    userId,
    action: AuditAction.DEPARTMENT_CREATED,
    entityType: "Department",
    entityId: department.id,
    metadata: {
      name: department.name,
      code: department.code,
    },
  });

  return department;
}

  async findAll(includeInactive = false) {
    return this.prisma.department.findMany({
      where: includeInactive ? {} : { isActive: true },
      orderBy: { name: "asc" },
    });
  }

  async update(id: string, dto: UpdateDepartmentDto) {
    return this.prisma.department.update({
      where: { id },
      data: {
        ...(dto.name !== undefined && { name: dto.name }),
        ...(dto.code !== undefined && { code: dto.code.toUpperCase() }),
        ...(dto.isActive !== undefined && { isActive: dto.isActive }),
      },
    });
  }
}
