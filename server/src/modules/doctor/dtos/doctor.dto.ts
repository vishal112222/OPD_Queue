import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsBoolean,
  IsInt,
  IsEmail,
  Min,
} from "class-validator";

export class CreateDoctorDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  password: string;

  @IsString()
  @IsNotEmpty()
  departmentId: string;

  @IsString()
  @IsNotEmpty()
  doctorCode: string;

  @IsString()
  @IsNotEmpty()
  roomNumber: string;

  @IsInt()
  @Min(1)
  @IsOptional()
  maxQueueSize?: number;
}

export class UpdateDoctorDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  departmentId?: string;

  @IsString()
  @IsOptional()
  roomNumber?: string;

  @IsBoolean()
  @IsOptional()
  isAvailable?: boolean;

  @IsInt()
  @Min(1)
  @IsOptional()
  maxQueueSize?: number;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}

export class AddConsultationNoteDto {
  @IsString()
  @IsNotEmpty()
  visitId: string;

  @IsString()
  @IsNotEmpty()
  notes: string;
}
