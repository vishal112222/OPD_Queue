import { Injectable, Scope, Inject } from "@nestjs/common";
import { REQUEST } from "@nestjs/core";
import { Request } from "express";
import {UserRole } from "src/modules/authentication/Constant";

@Injectable({ scope: Scope.REQUEST })
export class TenantContextService {
  private tenantId: string;

  constructor(@Inject(REQUEST) private readonly request: Request) {
    this.tenantId = (request as any).user?.tenantId;
  }

  getTenantId(): string {
    if (!this.tenantId) {
      throw new Error(
        "Tenant context not initialized. Ensure JwtAuthGuard is applied.",
      );
    }
    return this.tenantId;
  }

  setTenantId(tenantId: string): void {
    this.tenantId = tenantId;
  }

  isSuperAdmin(): boolean {
    return (this.request as any).user?.role === UserRole.SuperAdmin;
  }
}
