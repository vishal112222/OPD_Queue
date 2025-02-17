import { IsString, IsEmail, IsArray, IsOptional, MinLength } from 'class-validator';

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
  @IsOptional() // Makes the roles field optional
  roles?: string[];

  @IsString()
  @IsOptional()
  firstName?: string;

  @IsString()
  @IsOptional()
  lastName?: string;
}
