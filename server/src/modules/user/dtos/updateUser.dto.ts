import {
  IsString,
  IsEmail,
  IsOptional,
  IsNumber,
  IsNotEmpty,
  IsDefined,
  IsArray,
} from "class-validator";

export class UpdateUserDto {

  @IsString()
  @IsOptional()
  username: string;

  @IsEmail()
  email: string;


  @IsString()
  name: string;

  @IsNotEmpty()
  @IsDefined()
  __v: number;

  @IsNumber()
  @IsOptional()
  countryCode:number;

  @IsNumber()
  mobileNumber?:number;
}
