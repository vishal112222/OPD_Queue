import {
  Controller,
  Get,
  UseGuards,
  Request,
} from "@nestjs/common";
import { JwtAuthGuard } from "../../../core/guards/jwt-auth.guard";
import { RolesGuard } from "../../../core/guards/roles.guard";
import { Roles } from "../../../core/guards/roles.decorator";
import { UserRole } from "@prisma/client";

@Controller("users")
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  @Get("profile")
  getProfile(@Request() req) {
    return req.user;
  }

  @Get()
  @Roles(UserRole.SUPER_ADMIN)
  getUsers() {
    return { message: "User list endpoint - managed via doctor creation" };
  }
}
