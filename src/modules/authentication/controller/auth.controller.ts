import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  Get,
  UnauthorizedException,
} from "@nestjs/common";
import { AuthService } from "../services/auth.service";
import { JwtAuthGuard } from "../guards/jwt-auth.guard";
import { Permissions } from "../../../core/decorators/permissions.decorator";
import { PermissionsGuard } from "../guards/permissions.guards";
import { Tenant } from "../dto/TenantDto";

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("login")
  async login(@Body() loginDto: { email: string; password: string }) {
    const user = await this.authService.validateUser(
      loginDto.email,
      loginDto.password,
    );
    if (!user) {
      throw new UnauthorizedException("Invalid credentials");
    }
    return this.authService.login(user);
  }

  @Post("register")
  async register(@Body() registerDto: Tenant) {
    return this.authService.register(registerDto);
  }

  @Get("profile")
  @UseGuards(JwtAuthGuard)
  getProfile(@Request() req) {
    return req.user;
  }

  @Get("admin-data")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Permissions("read:admin-data")
  getAdminData() {
    return { message: "This is protected admin data" };
  }
}
