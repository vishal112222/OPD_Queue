import {
    IsString,
    IsDateString,
    IsOptional,
    IsEmail,
    IsNumber,
    IsDefined,
    IsObject,
  } from "class-validator";
  import { BaseDTO } from "src/core/dto/base-dto";
import { AuditEntity } from "src/modules/project/dtos/auditEntity.dto";
  
  export class UpdateClientDTO extends BaseDTO {
    @IsString()
    @IsOptional()
    clientId?: string;

    @IsString()
    clientName?: string;
   
    @IsOptional()
    status?:string
  
    @IsString()
    businessName?: string;
  
    @IsString()
    @IsEmail()
    pocEmailId?: string;
  
    @IsString()
    demography?: string;
  
    @IsString()
    industry?: string;
  
    @IsString()
    businessEntity?: string;
  
    @IsString()
    entitySize?: string;
  
    @IsString()
    websiteLink?: string;
  
    @IsOptional()
    companyLogo?: string;
    
    @IsString()
    pocName?: string;

    @IsString()
    pocContactNumber?: string;

    @IsString()
    leadershipName?: string;

    @IsString()
    leadershipContactNo?: string;

    @IsString()
    @IsEmail()
    leadershipEmailId?: string;

    @IsOptional()
    tenantId?: string;

    @IsNumber()
    @IsDefined()
    __v:number;

    @IsObject()
    auditEntity?: AuditEntity
  }
  