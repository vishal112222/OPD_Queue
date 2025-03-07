import {
  IsString,
  IsEmail,
  IsOptional,
  IsNumber,
  IsNotEmpty,
  IsDefined,
  IsArray,
} from "class-validator";

export class updateUserDto {

  @IsString()
  @IsOptional()
  username: string;

  @IsEmail()
  @IsOptional()
  email: string;

  @IsArray()
  @IsOptional()
  roles?: string[];

  @IsString()
  @IsOptional()
  name: string;

  @IsOptional()
  createDtTime?: Date;

  @IsOptional()
  updateDtTime?: Date;

  @IsNotEmpty()
  @IsDefined()
  __v: number;

  @IsOptional()
  status: string;

  @IsNumber()
  @IsOptional()
  countryCode:number;

  @IsNumber()
  @IsOptional()
  mobileNumber:number;
}
