import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  Res,
  Get,
  UnauthorizedException,
  Param,
  Req,
} from "@nestjs/common";
import { Response as ExpressResponse} from 'express'
import { AuthService } from "../services/auth.service";
import { JwtAuthGuard } from "../../../core/guards/jwt-auth.guard";
import { PermissionsGuard } from "../../../core/guards/permissions.guards";
import { TenantDTO } from "../dto/Tenant.dto";
import { VerifyOtpDTO } from "../dto/verify-otp.dto";
import { ResendOtpDTO } from "../dto/resend-otp.dto";
import { isCompanyEmail } from "src/utils/email.util";
import { LoginDto } from "../dto/login.dto";
import { JwtService } from '@nestjs/jwt';
import { TokenBlacklistService } from "src/modules/token-blacklist/token-blacklist.service";
interface Response extends ExpressResponse {
  cookie(name: string, value: string, options?: any): this;
  clearCookie(name: string, options?: any): this;
}

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService,
     private readonly jwtService: JwtService, 
     private readonly tokenBlacklistService: TokenBlacklistService,
    
  ) {}

  @Post("login")
  async login(@Body() loginDto:LoginDto,
  @Res({ passthrough: true }) response: Response) {
     if (!isCompanyEmail(loginDto.userEmail)) {
      throw new UnauthorizedException("Personal email addresses are not allowed");
    }
    const user = await this.authService.validateUser(
      loginDto.userEmail,
      loginDto.password,
    );

    if (!user) {
      throw new UnauthorizedException("Invalid credentials");
    }
    
    const { access_token, user: userDetails, success, message,menuItem } = await this.authService.login(user);
    
    // Set JWT in HTTP-only cookie
    response.cookie('Authentication', access_token, {
      httpOnly: true,
      secure: true,
      sameSite: 'strict', 
      maxAge: 24 * 60 * 60 * 1000 
    });
    const nextStep = "SHOW_DASHBOARD";
    
    // Return user details (but not the token)
    return { success,message,authState:{user: userDetails,menuItem,nextStep }};
  }

  @Post("register")
  async register(@Body() registerDto: TenantDTO) {
    return this.authService.register(registerDto);
  }

  @Post("aepocregister")
  async aepocregister(@Body() registerDto: TenantDTO) {
    return this.authService.aepocregister(registerDto);
  }

  @Get("profile")
  @UseGuards(JwtAuthGuard)
  getProfile(@Request() req) {
    return req.user;
  }

  @Get("admin-data")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  getAdminData() {
    return { message: "This is protected admin data" };
  }

@Post('logout')
@UseGuards(JwtAuthGuard)
async logout(
  @Req() req,
  @Res({ passthrough: true }) response: Response,
) {
  const token = req.cookies?.Authentication;

  if (token) {
    const decoded: any = this.jwtService.decode(token);
    if (decoded?.jti && decoded?.exp) {
      await this.tokenBlacklistService.blacklist(
        decoded.jti,
        decoded.exp,
      );
    }
  }

  response.clearCookie('Authentication', {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    path: '/',
  });

  return {
    success: true,
    message: 'Logged out successfully',
    nextStep: 'LOGIN',
  };
}

  

@Get('auth-info')
getAuthInfo(@Request() req) {
  return {
    token: req.cookies.Authentication,
  };
}

  @Post('verify-otp')
  @UseGuards(PermissionsGuard)
  async verifyOtp(@Body() verifyDto: VerifyOtpDTO)
  {
    const tenant = await this.authService.otpVerify(
      verifyDto.tenantId,
      verifyDto.phoneOtp,
    );

    return tenant;
  }

  @Post('resend-otp')
  async resendOtp(@Body() verifyDto:ResendOtpDTO)
  {
    const tenant = await this.authService.resendOTP(
      verifyDto.tenantId,
      verifyDto.resendFor,
    );

    return tenant;
  }

  @Post('forgot-password')
  @UseGuards(PermissionsGuard)
  async forgotPassword(@Body("userEmail") userEmail:LoginDto["userEmail"])
  {
       if (!isCompanyEmail(userEmail)) {
      throw new UnauthorizedException("Personal email addresses are not allowed");
    }
    const response = this.authService.forgotPassword(userEmail)
    return response;
  }

  @Post('reset-password/:token')
  async resetPassword(
    @Param('token') token: string,
    @Body('password') password: LoginDto["password"],
  ) {
    const response = await this.authService.resetPassword(token, password);
    return response;
  }
}
