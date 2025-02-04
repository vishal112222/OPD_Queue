import { Controller, Post, Body } from '@nestjs/common';
import { RegisterService } from '../services/register.service';
import { LoginService } from '../services/login.service';
import { LogOutService } from '../services/logout.service';
import { ForgotPasswordService } from '../services/forgotpassword.service';
import { PasswordResetService } from '../services/passwordreset.service';
import { OtpService } from '../services/otp.service';
import { RegisterRequestDto } from '../dtos/RegisterDtos';
import { LoginRequestDto } from '../dtos/LoginDtos';
import { LogoutRequestDto } from '../dtos/LoginDtos';
import { ForgotPasswordRequestDto } from '../dtos/LoginDtos';
import { PasswordResetRequestDto } from '../dtos/LoginDtos';
import { GenerateOtpRequestDto } from '../dtos/OtpDtos';
import { ValidateOtpRequestDto } from '../dtos/OtpDtos';


@Controller('auth')
export class AuthController {
  constructor(
    private readonly registerService: RegisterService,
    private readonly loginService: LoginService,
    private readonly logoutService: LogOutService,
    private readonly forgotPasswordService: ForgotPasswordService,
    private readonly passwordResetService: PasswordResetService,
    private readonly otpService: OtpService,
  ) {}

  @Post('register')
  async register(@Body() registerRequestDto: RegisterRequestDto) {
    return this.registerService.register(registerRequestDto); 
  }

  @Post('login')
  async login(@Body() loginRequestDto: LoginRequestDto) {
    return this.loginService.login(loginRequestDto); 
  }

  @Post('logout')
  async logout(@Body() logoutRequestDto: LogoutRequestDto) {
    return this.logoutService.logOut(logoutRequestDto); 
  }

  @Post('forgot-password')
  async forgetPassword(@Body() forgotPasswordRequestDto: ForgotPasswordRequestDto) {
    return this.forgotPasswordService.generateNewPassword(forgotPasswordRequestDto); 
  }

  @Post('password-reset')
  async passwordReset(@Body() passwordResetRequestDto: PasswordResetRequestDto) {
    return this.passwordResetService.resetPassword(passwordResetRequestDto); 
  }

  @Post('send-otp')
  async sendOtp(@Body() generateOtpRequestDto: GenerateOtpRequestDto) {
    return this.otpService.generateAndSendOtp(generateOtpRequestDto); 
  }

  @Post('validate-otp')
  async validateOtp(@Body() validateOtpRequestDto: ValidateOtpRequestDto) {
    return this.otpService.validateOtp(validateOtpRequestDto); 
  }
}
