import { IsString, IsEmail, IsOptional, MinLength, IsNumber } from "class-validator";
import { ObjectId } from "mongoose";

export class Tenant {
  @IsString()
  @IsOptional()
  tenantId?: string;

  @IsString()
  tenantName: string;

  @IsEmail()
  tenantEmail: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsOptional()
  createDtTime?: Date;

  @IsString()
  status?: string;

  @IsOptional()
  updateDtTime?: Date;

  @IsOptional()
  __v?: number;

  @IsOptional()
  _id: ObjectId;

  @IsNumber()
  tenantPhoneCountryCode: number

  @IsNumber()
  tenantPhone: number
}
