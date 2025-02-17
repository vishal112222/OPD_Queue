import { IsEmail, IsString, IsOptional, MinLength, IsArray  } from 'class-validator';
import { UserDto } from 'src/modules/user/dtos/userdto';

// RegisterRequestDto for handling registration requests
export class RegisterRequestDto {
  @IsEmail()
  email: string;

  @IsString()
  username: string;

  @IsString()
  @MinLength(8) // Minimum password length of 8 characters
  password: string;

  @IsArray()
  @IsOptional() // Makes the roles field optional
  roles?: string[]; // Optional roles field
}

// RegisterResponseDto for handling registration responses
export class RegisterResponseDto {
  user: UserDto; // User-specific information
  message: string; // Success or error message

  constructor(user: UserDto, message: string) {
    this.user = user;
    this.message = message;
  }
}
