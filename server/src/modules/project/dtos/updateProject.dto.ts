import {
  IsString,
  IsOptional,
  IsNumber,
  IsNotEmpty,
  IsDefined,
  IsDateString,
  IsArray,
  IsObject,
} from "class-validator";

export class updateProjectDto {

    @IsString()
    @IsOptional()
    name?: string;
   
    @IsString()
    @IsOptional()
    description?: string;
   
    @IsDateString()
    @IsOptional()
    startDate?: Date;
   
    @IsDateString()
    @IsOptional()
    endDate?: Date;
   
    @IsArray()
    @IsOptional()
    @IsString({ each: true })
    assignedUsers?: string[];
   
    @IsString()
    @IsOptional()
    createdBy?: string;
 
    @IsString()
    @IsOptional()
    status?: string;

    @IsDefined()
    @IsNotEmpty()
    @IsNumber()
    __v: number;
    
    @IsOptional()
    @IsString()
    scopingQSTRNR?: string

    @IsOptional()
    @IsObject()
    scopingQSTRNRData?: object

    @IsOptional()
    @IsString()
    currentAuditStage?: string;
}
