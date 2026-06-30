import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "src/core/database/prisma.service";
import { Prisma } from "@prisma/client";

interface TriageQuestion {
  id: string;
  text: string;
  options?: string[];
}

const TRIAGE_QUESTIONS: TriageQuestion[] = [
  {
    id: "q1",
    text: "What is your main symptom or concern today?",
  },
  {
    id: "q2",
    text: "Where is the pain or discomfort located?",
    options: ["Head", "Teeth/Jaw", "Ear", "Eye", "Knee/Joint", "Chest", "Abdomen", "Other"],
  },
  {
    id: "q3",
    text: "How long have you had this symptom?",
    options: ["Less than 1 day", "1-3 days", "4-7 days", "More than a week"],
  },
  {
    id: "q4",
    text: "Rate your pain level (1-10)",
    options: ["1-3 Mild", "4-6 Moderate", "7-10 Severe"],
  },
];

const DEPARTMENT_KEYWORDS: Record<string, string[]> = {
  DENTAL: ["tooth", "teeth", "dental", "jaw", "gum"],
  ORTHOPEDIC: ["knee", "joint", "bone", "fracture", "back", "spine", "hip"],
  ENT: ["ear", "nose", "throat", "hearing", "sinus"],
  OPHTHALMOLOGY: ["eye", "vision", "sight", "blind"],
};

@Injectable()
export class TriageService {
  constructor(private readonly prisma: PrismaService) {}

  async start(visitId: string) {
    const visit = await this.prisma.patientVisit.findUnique({
      where: { id: visitId },
    });
    if (!visit) throw new NotFoundException("Visit not found");

    const assessment = await this.prisma.triageAssessment.upsert({
      where: { visitId },
      create: {
        visitId,
        questions: TRIAGE_QUESTIONS as unknown as Prisma.InputJsonValue,
        answers: [] as Prisma.InputJsonValue,
      },
      update: {
        questions: TRIAGE_QUESTIONS as unknown as Prisma.InputJsonValue,
      },
    });

    return {
      visitId,
      assessmentId: assessment.id,
      questions: TRIAGE_QUESTIONS,
      currentQuestionIndex: 0,
      question: TRIAGE_QUESTIONS[0],
    };
  }

  async answer(visitId: string, answer: string) {
    const assessment = await this.prisma.triageAssessment.findUnique({
      where: { visitId },
    });
    if (!assessment) throw new NotFoundException("Triage not started");

    const answers = (assessment.answers as any[]) ?? [];
    const questions =
      (assessment.questions as unknown as TriageQuestion[]) ?? TRIAGE_QUESTIONS;
    const nextIndex = answers.length;

    answers.push({
      questionId: questions[nextIndex]?.id ?? `q${nextIndex + 1}`,
      question: questions[nextIndex]?.text ?? "",
      answer,
      answeredAt: new Date().toISOString(),
    });

    await this.prisma.triageAssessment.update({
      where: { visitId },
      data: { answers },
    });

    const nextQuestionIndex = answers.length;
    const isComplete = nextQuestionIndex >= questions.length;

    return {
      visitId,
      answered: answers.length,
      totalQuestions: questions.length,
      isComplete,
      nextQuestion: isComplete ? null : questions[nextQuestionIndex],
    };
  }

  async complete(visitId: string, overrideDepartmentId?: string) {
    const assessment = await this.prisma.triageAssessment.findUnique({
      where: { visitId },
      include: { visit: true },
    });
    if (!assessment) throw new NotFoundException("Triage not started");

    const answers = (assessment.answers as any[]) ?? [];
    const combinedText = answers
      .map((a) => `${a.question} ${a.answer}`)
      .join(" ")
      .toLowerCase();

    let recommendedCode = "GENERAL";
    let confidence = 0.5;

    for (const [code, keywords] of Object.entries(DEPARTMENT_KEYWORDS)) {
      const matches = keywords.filter((kw) => combinedText.includes(kw));
      if (matches.length > 0) {
        recommendedCode = code;
        confidence = Math.min(0.95, 0.6 + matches.length * 0.1);
        break;
      }
    }

    let department = overrideDepartmentId
      ? await this.prisma.department.findUnique({ where: { id: overrideDepartmentId } })
      : await this.prisma.department.findFirst({
          where: { code: recommendedCode, isActive: true },
        });

    if (!department) {
      department = await this.prisma.department.findFirst({
        where: { isActive: true },
      });
    }

    if (!department) {
      throw new NotFoundException("No active department available");
    }

    await this.prisma.triageAssessment.update({
      where: { visitId },
      data: {
        recommendedDepartmentId: department.id,
        confidenceScore: confidence,
      },
    });

    await this.prisma.patientVisit.update({
      where: { id: visitId },
      data: { assignedDepartmentId: department.id },
    });

    return {
      visitId,
      recommendedDepartment: department,
      confidenceScore: confidence,
      answers,
    };
  }
}
