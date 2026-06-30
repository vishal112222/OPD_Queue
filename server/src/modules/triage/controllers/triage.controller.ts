import { Controller, Post, Body } from "@nestjs/common";
import { TriageService } from "../services/triage.service";
import {
  StartTriageDto,
  AnswerTriageDto,
  CompleteTriageDto,
} from "../dtos/triage.dto";

@Controller("triage")
export class TriageController {
  constructor(private readonly triageService: TriageService) {}

  @Post("start")
  start(@Body() dto: StartTriageDto) {
    return this.triageService.start(dto.visitId);
  }

  @Post("answer")
  answer(@Body() dto: AnswerTriageDto) {
    return this.triageService.answer(dto.visitId, dto.answer);
  }

  @Post("complete")
  complete(@Body() dto: CompleteTriageDto) {
    return this.triageService.complete(dto.visitId, dto.departmentId);
  }
}
