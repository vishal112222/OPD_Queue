import {
    IsString,
    IsDateString,
    IsOptional,
    IsEmail,
    IsNumber,
    IsDefined,
  } from "class-validator";
  import { BaseDTO } from "src/core/dto/base-dto";
  
  export class updateClientDTO extends BaseDTO {

    @IsString()
    @IsOptional()
    clientId?: string;

    @IsString()
    @IsOptional()
    clientName: string;
   
    @IsOptional()
    status:string
  
    @IsString()
    @IsOptional()
    businessName: string;
  
    @IsString()
    @IsEmail()
    @IsOptional()
    pocEmailId: string;
  
    @IsString()
    @IsOptional()
    demography: string;
  
    @IsString()
    @IsOptional()
    industry: string;
  
    @IsString()
    @IsOptional()
    businessEntity: string;
  
    @IsString()
    @IsOptional()
    entitySize: string;
  
    @IsString()
    @IsOptional()
    websiteLink: string;
  
    @IsOptional()
    companyLogo?: string;
    
    @IsString()
    @IsOptional()
    pocName: string;

    @IsString()
    @IsOptional()
    pocContactNumber: string;

    @IsOptional()
    tenantId: string;

    @IsNumber()
    @IsDefined()
    __v:number;
  }
  