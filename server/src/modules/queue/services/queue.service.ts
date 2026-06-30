import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from "@nestjs/common";
import { PrismaService } from "src/core/database/prisma.service";
import { AuditLogService } from "src/modules/audit/services/audit-log.service";
import { QueueGateway } from "../gateways/queue.gateway";
import {
  AuditAction,
  DoctorQueueStatus,
  QueueEntryStatus,
  VisitStatus,
} from "@prisma/client";

@Injectable()
export class QueueService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogService: AuditLogService,
    private readonly queueGateway: QueueGateway,
  ) { }

  private getTodayDate(): Date {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return today;
  }

  private async getOrCreateDoctorQueue(doctorId: string) {
    const queueDate = this.getTodayDate();
    return this.prisma.doctorQueue.upsert({
      where: { doctorId_queueDate: { doctorId, queueDate } },
      create: { doctorId, queueDate, status: DoctorQueueStatus.OPEN },
      update: {},
    });
  }

  private async getActiveLoad(doctorId: string): Promise<number> {
    const queueDate = this.getTodayDate();
    const queue = await this.prisma.doctorQueue.findUnique({
      where: { doctorId_queueDate: { doctorId, queueDate } },
      include: {
        entries: {
          where: {
            status: { in: ["WAITING", "CALLED", "IN_PROGRESS"] },
          },
        },
      },
    });
    return queue?.entries.length ?? 0;
  }

  async assignLowestLoadDoctor(departmentId: string) {
    const doctors = await this.prisma.doctor.findMany({
      where: {
        departmentId,
        isAvailable: true,
        user: { isActive: true },
      },
    });

    if (doctors.length === 0) {
      throw new NotFoundException("No available doctors in department");
    }

    let selectedDoctor = doctors[0];
    let minLoad = await this.getActiveLoad(selectedDoctor.id);

    for (const doctor of doctors.slice(1)) {
      const load = await this.getActiveLoad(doctor.id);
      if (load < minLoad) {
        minLoad = load;
        selectedDoctor = doctor;
      }
    }

    if (minLoad >= selectedDoctor.maxQueueSize) {
      throw new BadRequestException("All doctors at maximum queue capacity");
    }

    return selectedDoctor;
  }

  async joinQueue(visitId: string, departmentId?: string, doctorId?: string) {
    const visit = await this.prisma.patientVisit.findUnique({
      where: { id: visitId },
      include: { patient: true, assignedDepartment: true },
    });
    if (!visit) throw new NotFoundException("Visit not found");

    const deptId = departmentId ?? visit.assignedDepartmentId;
    if (!deptId) {
      throw new BadRequestException("Department must be assigned before joining queue");
    }

    let assignedDoctorId = doctorId;
    if (!assignedDoctorId) {
      const doctor = await this.assignLowestLoadDoctor(deptId);
      assignedDoctorId = doctor.id;
    }

    const queue = await this.getOrCreateDoctorQueue(assignedDoctorId);

    const lastEntry = await this.prisma.queueEntry.findFirst({
      where: { queueId: queue.id },
      orderBy: { tokenNo: "desc" },
    });
    const tokenNo = (lastEntry?.tokenNo ?? 0) + 1;

    const entry = await this.prisma.queueEntry.create({
      data: {
        queueId: queue.id,
        visitId,
        tokenNo,
        status: QueueEntryStatus.WAITING,
      },
    });

    await this.prisma.patientVisit.update({
      where: { id: visitId },
      data: {
        assignedDoctorId,
        assignedDepartmentId: deptId,
        visitStatus: VisitStatus.IN_QUEUE,
      },
    });

    await this.auditLogService.log({
      action: AuditAction.QUEUE_ASSIGNED,
      entityType: "QueueEntry",
      entityId: entry.id,
      metadata: { visitId, doctorId: assignedDoctorId, tokenNo },
    });

    const doctor = await this.prisma.doctor.findUnique({
      where: { id: assignedDoctorId },
      include: {
        user: { select: { name: true } },
        department: true,
      },
    });

    await this.broadcastQueueUpdate(assignedDoctorId);

    return {
      tokenNumber: tokenNo,
      doctorName: doctor?.user.name,
      department: doctor?.department.name,
      roomNumber: doctor?.roomNumber,
      visitId,
      entryId: entry.id,
    };
  }

  async getDoctorQueue(doctorId: string) {
    const queueDate = this.getTodayDate();
    const doctor = await this.prisma.doctor.findUnique({
      where: { id: doctorId },
    });
    const queue = await this.prisma.doctorQueue.findUnique({
      where: { doctorId_queueDate: { doctorId, queueDate } },
      include: {
        entries: {
          orderBy: { tokenNo: "asc" },
          include: {
            visit: {
              include: {
                patient: {
                  select: { id: true, name: true, age: true, gender: true, patientNumber: true },
                },
                triageAssessment: {
                  include: {
                    recommendedDepartment: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    const waitingCount = queue?.entries.filter(
      (e) => e.status === QueueEntryStatus.WAITING,
    ).length ?? 0;

    const currentEntry = queue?.entries.find(
      (e) =>
        e.status === QueueEntryStatus.CALLED ||
        e.status === QueueEntryStatus.IN_PROGRESS,
    );

    return {
      doctorId,
      roomNumber: doctor?.roomNumber || "—",
      currentToken: queue?.currentToken ?? 0,
      waitingCount,
      currentPatient: currentEntry
        ? {
          tokenNo: currentEntry.tokenNo,
          status: currentEntry.status,
          patient: currentEntry.visit.patient,
          visitId: currentEntry.visitId,
          triageAssessment: currentEntry.visit.triageAssessment,
        }
        : null,
      waitingQueue: queue?.entries
        .filter((e) => e.status === QueueEntryStatus.WAITING)
        .map((e) => ({
          tokenNo: e.tokenNo,
          patientName: e.visit.patient.name,
          visitId: e.visitId,
        })) ?? [],
    };
  }

  async callNext(doctorId: string, userId?: string) {
    const queue = await this.getOrCreateDoctorQueue(doctorId);

    const nextEntry = await this.prisma.queueEntry.findFirst({
      where: {
        queueId: queue.id,
        status: QueueEntryStatus.WAITING,
      },
      orderBy: { tokenNo: "asc" },
      include: {
        visit: {
          include: {
            patient: {
              select: { id: true, name: true, age: true, gender: true, patientNumber: true, phone: true },
            },
          },
        },
      },
    });

    if (!nextEntry) {
      throw new NotFoundException("No waiting patients in queue");
    }

    const updated = await this.prisma.queueEntry.update({
      where: { id: nextEntry.id },
      data: {
        status: QueueEntryStatus.CALLED,
        calledAt: new Date(),
      },
    });

    await this.prisma.doctorQueue.update({
      where: { id: queue.id },
      data: { currentToken: nextEntry.tokenNo },
    });

    await this.auditLogService.log({
      userId,
      action: AuditAction.PATIENT_CALLED,
      entityType: "QueueEntry",
      entityId: updated.id,
      metadata: { tokenNo: nextEntry.tokenNo, visitId: nextEntry.visitId },
    });

    await this.broadcastQueueUpdate(doctorId);

    return {
      tokenNo: nextEntry.tokenNo,
      visitId: nextEntry.visitId,
      patient: nextEntry.visit.patient,
      calledAt: updated.calledAt,
    };
  }

  async markNoShow(doctorId: string, visitId: string, userId?: string) {
    const queue = await this.getOrCreateDoctorQueue(doctorId);

    const entry = await this.prisma.queueEntry.findFirst({
      where: {
        queueId: queue.id,
        visitId,
        status: { in: [QueueEntryStatus.CALLED, QueueEntryStatus.WAITING] },
      },
    });

    if (!entry) {
      throw new NotFoundException("Active queue entry not found");
    }

    await this.prisma.queueEntry.update({
      where: { id: entry.id },
      data: { status: QueueEntryStatus.NO_SHOW },
    });

    const lastEntry = await this.prisma.queueEntry.findFirst({
      where: { queueId: queue.id },
      orderBy: { tokenNo: "desc" },
    });
    const newTokenNo = (lastEntry?.tokenNo ?? 0) + 1;

    const newEntry = await this.prisma.queueEntry.create({
      data: {
        queueId: queue.id,
        visitId,
        tokenNo: newTokenNo,
        status: QueueEntryStatus.WAITING,
      },
    });

    await this.auditLogService.log({
      userId,
      action: AuditAction.PATIENT_NO_SHOW,
      entityType: "QueueEntry",
      entityId: entry.id,
      metadata: { oldToken: entry.tokenNo, newToken: newTokenNo, newEntryId: newEntry.id },
    });

    await this.broadcastQueueUpdate(doctorId);

    return {
      noShowToken: entry.tokenNo,
      newTokenNumber: newTokenNo,
      visitId,
    };
  }

  async startConsultation(doctorId: string, visitId: string, userId?: string) {
    const queue = await this.getOrCreateDoctorQueue(doctorId);

    const entry = await this.prisma.queueEntry.findFirst({
      where: {
        queueId: queue.id,
        visitId,
        status: QueueEntryStatus.CALLED,
      },
    });

    if (!entry) {
      throw new BadRequestException("Patient must be called before starting consultation");
    }

    await this.prisma.queueEntry.update({
      where: { id: entry.id },
      data: {
        status: QueueEntryStatus.IN_PROGRESS,
        startedAt: new Date(),
      },
    });

    await this.prisma.patientVisit.update({
      where: { id: visitId },
      data: { visitStatus: VisitStatus.IN_PROGRESS },
    });

    await this.auditLogService.log({
      userId,
      action: AuditAction.CONSULTATION_STARTED,
      entityType: "QueueEntry",
      entityId: entry.id,
      metadata: { visitId },
    });

    await this.broadcastQueueUpdate(doctorId);

    return { visitId, status: QueueEntryStatus.IN_PROGRESS };
  }

  async completeConsultation(
    doctorId: string,
    visitId: string,
    notes?: string,
    userId?: string,
  ) {
    const queue = await this.getOrCreateDoctorQueue(doctorId);

    const entry = await this.prisma.queueEntry.findFirst({
      where: {
        queueId: queue.id,
        visitId,
        status: QueueEntryStatus.IN_PROGRESS,
      },
    });

    if (!entry) {
      throw new BadRequestException("No in-progress consultation found");
    }

    await this.prisma.queueEntry.update({
      where: { id: entry.id },
      data: {
        status: QueueEntryStatus.COMPLETED,
        completedAt: new Date(),
      },
    });

    await this.prisma.patientVisit.update({
      where: { id: visitId },
      data: { visitStatus: VisitStatus.COMPLETED },
    });

    if (notes) {
      await this.prisma.consultationNote.create({
        data: { visitId, doctorId, notes },
      });
    }

    await this.auditLogService.log({
      userId,
      action: AuditAction.PATIENT_COMPLETED,
      entityType: "QueueEntry",
      entityId: entry.id,
      metadata: { visitId, hasNotes: !!notes },
    });

    await this.broadcastQueueUpdate(doctorId);

    return { visitId, status: QueueEntryStatus.COMPLETED };
  }

  async getDisplayData() {
    const doctors = await this.prisma.doctor.findMany({
      where: { isAvailable: true, user: { isActive: true } },
      include: {
        user: { select: { name: true } },
        department: { select: { name: true } },
      },
    });

    const queueDate = this.getTodayDate();
    const displays = [];

    for (const doctor of doctors) {
      const queue = await this.prisma.doctorQueue.findUnique({
        where: { doctorId_queueDate: { doctorId: doctor.id, queueDate } },
        include: {
          entries: {
            where: {
              status: { in: ["WAITING", "CALLED", "IN_PROGRESS"] },
            },
            orderBy: { tokenNo: "asc" },
          },
        },
      });

      const currentToken = queue?.currentToken ?? 0;
      const nextTokens = (queue?.entries ?? [])
        .filter((e) => e.status === QueueEntryStatus.WAITING)
        .slice(0, 5)
        .map((e) => e.tokenNo);

      displays.push({
        doctorName: doctor.user.name,
        roomNumber: doctor.roomNumber,
        department: doctor.department.name,
        currentToken,
        nextTokens,
        queueCount: queue?.entries.filter((e) => e.status === QueueEntryStatus.WAITING).length ?? 0,
      });
    }

    return displays;
  }

  async broadcastQueueUpdate(doctorId: string) {
    const queueDate = this.getTodayDate();
    const queue = await this.prisma.doctorQueue.findUnique({
      where: { doctorId_queueDate: { doctorId, queueDate } },
      include: {
        entries: {
          where: {
            status: { in: ["WAITING", "CALLED", "IN_PROGRESS"] },
          },
          orderBy: { tokenNo: "asc" },
        },
      },
    });

    const currentToken = queue?.currentToken ?? 0;
    const nextTokens = (queue?.entries ?? [])
      .filter((e) => e.status === QueueEntryStatus.WAITING)
      .slice(0, 5)
      .map((e) => e.tokenNo);
    const queueCount = queue?.entries.filter(
      (e) => e.status === QueueEntryStatus.WAITING,
    ).length ?? 0;

    this.queueGateway.broadcastQueueUpdate(doctorId, {
      currentToken,
      nextTokens,
      queueCount,
    });
  }

  async verifyDoctorAccess(doctorId: string, userDoctorId?: string, role?: string) {
    if (role === "SUPER_ADMIN") return;
    if (userDoctorId !== doctorId) {
      throw new ForbiddenException("Cannot access another doctor's queue");
    }
  }
}
