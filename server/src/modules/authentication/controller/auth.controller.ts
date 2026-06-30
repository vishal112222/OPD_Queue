import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  Res,
  Req,
  UnauthorizedException,
  Param,
} from "@nestjs/common";
import { Response as ExpressResponse } from "express";
import { AuthService } from "../services/auth.service";
import { JwtAuthGuard } from "../../../core/guards/jwt-auth.guard";
import { LoginDto } from "../dto/login.dto";
import { JwtService } from "@nestjs/jwt";
import { TokenBlacklistService } from "src/modules/token-blacklist/token-blacklist.service";

interface Response extends ExpressResponse {
  cookie(name: string, value: string, options?: any): this;
  clearCookie(name: string, options?: any): this;
}

@Controller("auth")
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly jwtService: JwtService,
    private readonly tokenBlacklistService: TokenBlacklistService,
  ) {}

  @Post("login")
  async login(
    @Body() loginDto: LoginDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const user = await this.authService.validateUser(
      loginDto.userEmail,
      loginDto.password,
    );

    if (!user) {
      throw new UnauthorizedException("Invalid credentials");
    }

    const { access_token, user: userDetails, success, message } =
      await this.authService.login(user);

    response.cookie("Authentication", access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000,
    });

    return {
      success,
      message,
      authState: { user: userDetails, nextStep: "SHOW_DASHBOARD" },
    };
  }

  @Post("logout")
  @UseGuards(JwtAuthGuard)
  async logout(
    @Req() req,
    @Res({ passthrough: true }) response: Response,
  ) {
    const token = req.cookies?.Authentication;

    if (token) {
      const decoded: any = this.jwtService.decode(token);
      if (decoded?.jti && decoded?.exp) {
        await this.tokenBlacklistService.blacklist(decoded.jti, decoded.exp);
      }
    }

    response.clearCookie("Authentication", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
    });

    return {
      success: true,
      message: "Logged out successfully",
      nextStep: "LOGIN",
    };
  }

  @Post("reset-password/:token")
  async resetPassword(
    @Param("token") token: string,
    @Body("password") password: LoginDto["password"],
  ) {
    return this.authService.resetPassword(token, password);
  }
}
