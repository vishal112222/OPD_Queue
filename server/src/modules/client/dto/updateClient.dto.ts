import {
    IsString,
    IsDateString,
    IsOptional,
    IsEmail,
    IsNumber,
    IsDefined,
  } from "class-validator";
  import { BaseDTO } from "src/core/dto/base-dto";
  
  export class UpdateClientDTO extends BaseDTO {
    @IsString()
    @IsOptional()
    clientId: string;
  
    @IsString()
    @IsOptional()
    clientName: string;
  
    @IsDateString()
    @IsOptional()
    onboardDate: Date;
  
    @IsString()
    @IsOptional()
    location: string;
  
    @IsEmail()
    @IsOptional()
    email: string;
  
    @IsString()
    @IsOptional()
    address: string;
  
    @IsString()
    @IsOptional()
    status: string;

    @IsOptional()
    @IsOptional()
    tenantId: string;

    @IsNumber()
    @IsDefined()
    __v:number;
  }
  