import {
  IsString,
  IsEmail,
  IsArray,
  IsOptional,
  MinLength,
  IsNumber,
} from "class-validator";

export class UserDto {

  @IsString()
  username: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8) // Example: Minimum password length of 8 characters
  @IsOptional()
  password: string; // Add password field to store the hashed value

  @IsString()
  role: string;

  @IsString()
  name: string;

  @IsOptional()
  createDtTime?: Date;

  @IsOptional()
  updateDtTime?: Date;

  @IsOptional()
  __v?: number;

  @IsOptional()
  _id?: object;

  @IsOptional()
  tenantId?: string;

  @IsOptional()
  status: string;

  @IsNumber()
  countryCode:number;

  @IsNumber()
  mobileNumber:number;

  @IsOptional()
  createdBy: string;
}
