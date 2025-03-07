import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { TenantContextService } from "../../core/tenant/tenant-context.service";
import { RoleService } from "../../core/service/role.service";

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly roleService: RoleService,
    private readonly tenantContext: TenantContextService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromRequest(request);

    if (!token) {
      throw new UnauthorizedException("Missing JWT token");
    }

    try {
      const payload = this.jwtService.verify(token);
console.log("jwt auth guard check",payload)
      // Attach user to request
      request.user = payload;
      // Set tenant context
      this.tenantContext.setTenantId(payload.tenantId);

      // Fetch and attach permissions
      const permissions = await this.roleService.getPermissionsForRole(
        payload.roles,
      );
      request.user.permissions = permissions;

      return true;
    } catch (error) {
      throw new UnauthorizedException("Invalid JWT token", error);
    }
  }

  private extractTokenFromRequest(request: any): string | undefined {
    // First try to get token from cookie
    const cookie = request.cookies?.Authentication;
    if (cookie) return cookie;
    
    // Fallback to Authorization header
    const [type, token] = request.headers.authorization?.split(" ") ?? [];
    return type === "Bearer" ? token : undefined;
  }
}
