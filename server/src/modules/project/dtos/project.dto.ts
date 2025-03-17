import {
    IsString,
    IsDateString,
    IsArray,
    IsOptional,
  } from "class-validator";
import { BaseDTO } from "src/core/dto/base-dto";
  
  export class ProjectDTO extends BaseDTO  {
    @IsString()
    name: string;
  
    @IsString()
    description: string;
  
    @IsDateString()
    startDate: Date;
  
    @IsDateString()
    endDate: Date;
  
    @IsArray()
    @IsString({ each: true })
    assignedUsers: string[];
  
    @IsString()
    createdBy: string;

    @IsString()
    @IsOptional()
    status: string;

    @IsString()
    @IsOptional()
    tenantId: string;

    @IsOptional()
    @IsString()
    fileName?: string;
  
    @IsOptional()
    @IsString()
    filePath?: string;
  
    @IsOptional()
    @IsString()
    documentType?: string;

    @IsString()
    @IsOptional()
    prototype?:string;
  }
  