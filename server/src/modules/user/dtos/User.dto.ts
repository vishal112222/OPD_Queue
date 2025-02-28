import {
  IsString,
  IsEmail,
  IsArray,
  IsOptional,
  MinLength,
} from "class-validator";

export class UserDto {
  @IsString()
  @IsOptional()
  id?: string;

  @IsString()
  username: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8) // Example: Minimum password length of 8 characters
  password: string; // Add password field to store the hashed value

  @IsArray()
  role: string;

  @IsString()
  @IsOptional()
  firstName?: string;

  @IsString()
  @IsOptional()
  lastName?: string;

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
}
