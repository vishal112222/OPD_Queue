import { Controller, Post, Body, UseInterceptors, UploadedFile } from "@nestjs/common";
import { PatientService } from "../services/patient.service";
import { RegisterPatientDto } from "../dtos/patient.dto";
import { FileInterceptor } from "@nestjs/platform-express";

@Controller("patients")
export class PatientController {
  constructor(private readonly patientService: PatientService) {}

  @Post("register")
  register(@Body() dto: RegisterPatientDto) {
    return this.patientService.register(dto);
  }

  @Post("ocr")
  @UseInterceptors(FileInterceptor("file"))
  ocr(@UploadedFile() file: any) {
    return this.patientService.processOcr(file);
  }
}
