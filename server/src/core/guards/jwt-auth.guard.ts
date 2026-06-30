import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { TokenBlacklistService } from "src/modules/token-blacklist/token-blacklist.service";

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly tokenBlacklistService: TokenBlacklistService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = request.cookies?.Authentication;

    if (!token) {
      throw new UnauthorizedException("Authentication required");
    }

    let payload: any;
    try {
      payload = this.jwtService.verify(token);
    } catch {
      throw new UnauthorizedException("Invalid or expired token");
    }

    if (await this.tokenBlacklistService.isBlacklisted(payload.jti)) {
      throw new UnauthorizedException("Session revoked");
    }

    request.user = {
      id: payload.sub,
      email: payload.email,
      role: payload.role,
      doctorId: payload.doctorId,
    };

    return true;
  }
}
