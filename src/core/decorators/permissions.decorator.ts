import { SetMetadata } from '@nestjs/common';

export const PERMISSIONS_KEY = 'permissions';
export const Permissions = (...permissions: string[]) =>
  SetMetadata(PERMISSIONS_KEY, permissions);

// core/auth/tenant/tenant-context.service.ts
import { Injectable, Scope, Inject } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { Request } from 'express';

@Injectable({ scope: Scope.REQUEST })
export class TenantContextService {
  private tenantId: string;

  constructor(@Inject(REQUEST) private readonly request: Request) {
    // Will be set by JwtAuthGuard when token is verified
    this.tenantId = (request as any).user?.tenantId;
  }

  getTenantId(): string {
    if (!this.tenantId) {
      throw new Error(
        'Tenant context not initialized. Ensure JwtAuthGuard is applied.',
      );
    }
    return this.tenantId;
  }

  setTenantId(tenantId: string): void {
    this.tenantId = tenantId;
  }
}
