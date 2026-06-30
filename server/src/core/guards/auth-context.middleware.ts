import { Injectable, NestMiddleware } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Request, Response } from "express";
import { UserContext } from "../contexts/user.context";

@Injectable()
export class AuthContextMiddleware implements NestMiddleware {
  constructor(private readonly jwtService: JwtService) {}

  async use(req: Request, res: Response, next: Function) {
    try {
      const token =
        req.cookies?.Authentication ||
        this.extractTokenFromHeader(req);

      if (token) {
        try {
          const payload = this.jwtService.verify(token);

          await UserContext.getInstance().run(
            {
              userId: payload.sub,
              roles: payload.role ? [payload.role] : [],
              permissions: [],
              isProductAdmin: payload.role === "SUPER_ADMIN",
            },
            async () => {
              req.user = {
                id: payload.sub,
                email: payload.email,
                role: payload.role,
                doctorId: payload.doctorId,
              };
              next();
            },
          );
        } catch {
          next();
        }
      } else {
        next();
      }
    } catch (error) {
      console.error("Auth middleware error:", error);
      next();
    }
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(" ") ?? [];
    return type === "Bearer" ? token : undefined;
  }
}
