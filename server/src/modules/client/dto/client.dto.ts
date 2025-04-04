import {
    IsString,
    IsDateString,
    IsOptional,
    IsEmail,
  } from "class-validator";
  import { BaseDTO } from "src/core/dto/base-dto";
  
  export class ClientDTO extends BaseDTO {
    @IsString()
    @IsOptional()
    clientId?: string;
  
    @IsString()
    clientName: string;
  
    @IsDateString()
    onboardDate: Date;
  
    @IsString()
    location: string;
  
    @IsString()
    @IsEmail()
    email: string;
  
    @IsString()
    address: string;
  
    @IsString()
    status: string;

    @IsOptional()
    tenantId?: string;
  }
  