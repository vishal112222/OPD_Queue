import { IsString, IsNotEmpty, IsOptional } from "class-validator";

export class StartTriageDto {
  @IsString()
  @IsNotEmpty()
  visitId: string;
}

export class AnswerTriageDto {
  @IsString()
  @IsNotEmpty()
  visitId: string;

  @IsString()
  @IsNotEmpty()
  answer: string;
}

export class CompleteTriageDto {
  @IsString()
  @IsNotEmpty()
  visitId: string;

  @IsString()
  @IsOptional()
  departmentId?: string;
}

export class JoinQueueDto {
  @IsString()
  @IsNotEmpty()
  visitId: string;

  @IsString()
  @IsOptional()
  departmentId?: string;

  @IsString()
  @IsOptional()
  doctorId?: string;
}

export class DoctorQueueActionDto {
  @IsString()
  @IsNotEmpty()
  doctorId: string;

  @IsString()
  @IsOptional()
  visitId?: string;
}

export class CompleteConsultationDto {
  @IsString()
  @IsNotEmpty()
  doctorId: string;

  @IsString()
  @IsNotEmpty()
  visitId: string;

  @IsString()
  @IsOptional()
  notes?: string;
}
