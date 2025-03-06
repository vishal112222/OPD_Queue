import {
  IsString,
  IsEmail,
  IsOptional,
  IsNumber,
} from "class-validator";
import { BaseDTO } from "src/core/dto/base-dto";

export class updateUserDto extends BaseDTO {

  @IsString()
  @IsOptional()
  username: string;

  @IsEmail()
  @IsOptional()
  email: string;

  @IsString()
  @IsOptional()
  role: string;

  @IsString()
  @IsOptional()
  name: string;

  @IsOptional()
  createDtTime?: Date;

  @IsOptional()
  updateDtTime?: Date;

  @IsOptional()
  __v?: number;

  @IsOptional()
  status: string;

  @IsNumber()
  @IsOptional()
  countryCode:number;

  @IsNumber()
  @IsOptional()
  mobileNumber:number;
}
