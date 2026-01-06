// // core/auth/guards/jwt-auth.guard.ts
// import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
// import { UserContext } from '../contexts/user.context';

import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { TokenBlacklistService } from "src/modules/token-blacklist/token-blacklist.service";


// @Injectable()
// export class JwtAuthGuard implements CanActivate {
//   canActivate(context: ExecutionContext): boolean {
//     // Check if user context is set
//     if (!UserContext.getInstance().getUserId()) {
//       throw new UnauthorizedException('Authentication required');
//     }
    
//     // User is authenticated
//     return true;
//   }
// }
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
      throw new UnauthorizedException('Authentication required');
    }

    let payload: any;
    try {
      payload = this.jwtService.verify(token);
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }

    // 🔥 THIS STOPS REPLAY
    if (await this.tokenBlacklistService.isBlacklisted(payload.jti)) {
      throw new UnauthorizedException('Session revoked');
    }

    request.user = {
      id: payload.sub,
      email: payload.email,
      roles: payload.roles,
      tenantId: payload.tenantId,
    };

    return true;
  }
}
