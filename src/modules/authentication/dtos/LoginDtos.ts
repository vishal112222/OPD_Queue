import { IsEmail, IsString, IsNotEmpty, MinLength } from 'class-validator';
import { UserDto } from 'src/modules/user/dtos/userdto';

// LoginRequestDto for handling login requests
export class LoginRequestDto {
  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  password: string;
}

// LoginResponseDto for handling login responses
export class LoginResponseDto {
  accessToken: string;
  refreshToken?: string; // Optional, useful for token refresh flow
  user: UserDto; // User-specific information
  expiresIn: number; // Token expiration time

  constructor(accessToken: string, user: UserDto, expiresIn: number, refreshToken?: string) {
    this.accessToken = accessToken;
    this.user = user;
    this.expiresIn = expiresIn;
    this.refreshToken = refreshToken;
  }
}

// LogoutRequestDto for handling logout requests
export class LogoutRequestDto {
  @IsString()
  @IsNotEmpty()
  accessToken: string; // The access token of the user to be logged out
}

// LogoutResponseDto for handling logout responses
export class LogoutResponseDto {
  message: string; // Message confirming logout success

  constructor(message: string) {
    this.message = message;
  }
}

// ForgotPasswordRequestDto for handling forgot password requests
export class ForgotPasswordRequestDto {
  @IsEmail()
  email: string; // Email of the user requesting the password reset

  @IsString()
  @IsNotEmpty()
  action: string; // Action for which the password is being reset (e.g., "reset", "recover")
}

// ForgotPasswordResponseDto for handling forgot password request
export class ForgotPasswordResponseDto {
  message: string;
  status: boolean;
}

// PasswordResetRequestDto for handling password reset requests
export class PasswordResetRequestDto {
  accessToken: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(8, { message: 'Password must be at least 8 characters long.' }) // Minimum password length
  newPassword: string; // The new password to set

  @IsString()
  @IsNotEmpty()
  otp: string; // The OTP for validating the password reset request
}

// PasswordResetResponseDto for handling password reset response
export class PasswordResetResponseDto {
  message: string;
  status: boolean;
  newPassword?: string; // Optional field for the new password
  accessToken?: string; // Optional field for the reset token
}
