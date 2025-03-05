import {
    IsString,
    IsDateString,
    IsArray,
    IsOptional,
  } from "class-validator";
  
  export class ProjectDto {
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
    tenatId: string;
  }
  