import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/core/database/prisma.service";
import { RegisterPatientDto } from "../dtos/patient.dto";
import { AuditLogService } from "src/modules/audit/services/audit-log.service";
import { AuditAction, VisitStatus } from "@prisma/client";
import { TwilioService } from "src/modules/twilio/services/twilio.service";
import * as fs from "fs";
import * as path from "path";
import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

@Injectable()
export class PatientService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogService: AuditLogService,
    private readonly twilioService: TwilioService,
  ) {}

  private async generatePatientNumber(): Promise<string> {
    const today = new Date();
    const prefix = `P${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, "0")}${String(today.getDate()).padStart(2, "0")}`;
    const count = await this.prisma.patient.count({
      where: {
        patientNumber: { startsWith: prefix },
      },
    });
    return `${prefix}-${String(count + 1).padStart(4, "0")}`;
  }

  async register(dto: RegisterPatientDto) {
    const patientNumber = await this.generatePatientNumber();

    const patient = await this.prisma.patient.create({
      data: {
        patientNumber,
        name: dto.name,
        age: dto.age,
        gender: dto.gender,
        phone: dto.phone,
        preferredLanguage: dto.preferredLanguage ?? "ENGLISH",
      },
    });

    const visit = await this.prisma.patientVisit.create({
      data: {
        patientId: patient.id,
        visitStatus: VisitStatus.REGISTERED,
      },
    });

    await this.auditLogService.log({
      action: AuditAction.PATIENT_REGISTERED,
      entityType: "Patient",
      entityId: patient.id,
      metadata: { patientNumber, visitId: visit.id },
    });

    // Trigger outbound triage call in the background without blocking the registration API response
    this.twilioService.makeOutboundCall(patient.phone, patient.id).catch(() => {});

    return { patient, visit };
  }

  async processOcr(file: any) {
    if (!file) {
      return {
        success: false,
        message: "No image file provided.",
        confidence: 0,
      };
    }

    const hasBuffer = !!file.buffer;
    const size = file.size || 0;

    if (!hasBuffer || size === 0) {
      return {
        success: false,
        message: "Invalid file buffer or empty file.",
        confidence: 0,
      };
    }

    // Locate the project root dynamically by traversing up to find package.json
    let currentDir = __dirname;
    while (currentDir && !fs.existsSync(path.join(currentDir, "package.json"))) {
      const parentDir = path.dirname(currentDir);
      if (parentDir === currentDir) break;
      currentDir = parentDir;
    }
    const projectRoot = currentDir;

    // Generate temp file path
    const tempDir = path.join(projectRoot, "temp");
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }
    const tempFilePath = path.join(tempDir, `ocr_${Date.now()}_${Math.random().toString(36).substr(2, 9)}.jpg`);

    try {
      // Save buffer to temporary file
      fs.writeFileSync(tempFilePath, file.buffer);

      // Path to python OCR script
      const scriptPath = path.join(projectRoot, "src/utils/ocr_processor.py");

      // Execute Python script using py -3.10
      // We wrap the path in double quotes to handle spaces in folder paths
      const command = `py -3.10 "${scriptPath}" "${tempFilePath}"`;
      
      const { stdout, stderr } = await execAsync(command);

      if (stderr) {
        console.warn("OCR script stderr output:", stderr);
      }

      // Parse JSON from stdout robustly by extracting the JSON object string
      let result;
      try {
        const jsonStart = stdout.indexOf("{");
        const jsonEnd = stdout.lastIndexOf("}") + 1;
        if (jsonStart === -1 || jsonEnd === -1) {
          throw new Error("No JSON object found in stdout");
        }
        const jsonString = stdout.slice(jsonStart, jsonEnd);
        result = JSON.parse(jsonString);
      } catch (err) {
        console.error("Failed to parse OCR stdout:", stdout, err);
        return {
          success: false,
          confidence: 0.0,
          message: "OCR processing failed: Invalid output format from scanner.",
        };
      }

      if (!result.success) {
        return {
          success: false,
          confidence: result.confidence || 0.0,
          message: result.message || "Failed to scan Aadhaar card.",
        };
      }

      // Calculate age from dob (DD-MM-YYYY)
      let age = 30; // default fallback
      const dobStr = result.data.dob;
      if (dobStr) {
        const parts = dobStr.split("-");
        if (parts.length === 3) {
          const birthYear = parseInt(parts[2], 10);
          if (!isNaN(birthYear)) {
            age = new Date().getFullYear() - birthYear;
          }
        }
      }

      return {
        success: true,
        confidence: result.confidence,
        data: {
          name: result.data.name,
          gender: result.data.gender,
          dob: result.data.dob,
          age: age,
          aadhaarNumber: result.data.aadhaarNumber,
        }
      };

    } catch (error) {
      console.error("Error running Aadhaar card OCR:", error);
      return {
        success: false,
        confidence: 0.0,
        message: `OCR processing failed: ${error.message}`,
      };
    } finally {
      // Clean up temp file
      try {
        if (fs.existsSync(tempFilePath)) {
          fs.unlinkSync(tempFilePath);
        }
      } catch (cleanupError) {
        console.error("Error cleaning up OCR temp file:", cleanupError);
      }
    }
  }
}
