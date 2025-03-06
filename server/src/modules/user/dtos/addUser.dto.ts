import { IsBoolean, IsDate, IsEmail, IsNumber, IsOptional, IsString } from "class-validator";
import { BaseDTO } from "src/core/dto/base-dto";
import { UserDTO } from "./User.dto";

export class addUserDTO extends BaseDTO {
   
  data:UserDTO

  @IsBoolean()
  success:boolean;

  @IsString()
  message: string;
}