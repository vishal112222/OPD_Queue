import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { UserService } from "src/modules/user/services/user.service";
import { PasswordHashingService } from "./password-hasing.service";
import { PrismaService } from "src/core/database/prisma.service";
import { randomUUID } from "crypto";

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
    private readonly passwordHashingService: PasswordHashingService,
    private readonly prisma: PrismaService,
  ) {}

  async validateUser(email: string, password: string) {
    const user = await this.userService.validateCredentials(email, password);

    if (!user) {
      throw new NotFoundException("User not found");
    }

    if (!user.isActive) {
      throw new ForbiddenException("User is inactive");
    }

    const { password: _, ...result } = user;
    return result;
  }

  async login(user: Omit<ReturnType<typeof Object.assign>, "password">) {
    let doctorId: string | undefined;
    if (user.role === "DOCTOR") {
      const doctor = await this.prisma.doctor.findUnique({
        where: { userId: user.id },
      });
      doctorId = doctor?.id;
    }

    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
      doctorId,
      jti: randomUUID(),
    };

    return {
      success: true,
      message: "Login successful.",
      access_token: this.jwtService.sign(payload, { expiresIn: "24h" }),
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        doctorId,
      },
    };
  }

  async resetPassword(token: string, password: string) {
    let decoded: any;
    try {
      decoded = this.jwtService.verify(token);
      console.log("decoded==>",decoded)
    } catch {
      throw new ForbiddenException("Invalid or expired reset token");
    }

    await this.userService.updatePassword(decoded.sub, password);

    return {
      success: true,
      message: "Password updated successfully",
      nextStep: "LOGIN",
    };
  }
}
