import {
  IsString,
  IsOptional,
  IsNumber,
  IsNotEmpty,
  IsDefined,
  IsDateString,
  IsObject,
} from "class-validator";

export class UpdateProjectDto {

    @IsString()
    @IsOptional()
    projectName?: string;
   
    @IsString()
    @IsOptional()
    description?: string;
   
    @IsDateString()
    @IsOptional()
    startDate?: Date;
   
    @IsDateString()
    @IsOptional()
    endDate?: Date;
   
    @IsOptional()
    @IsString()
    client?: string;
   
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

    @IsOptional()
    clientInfo?: object;

    @IsOptional()
    QAInfo?: object;

    @IsOptional()
    QSAInfo?: object;
}
