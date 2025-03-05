// core/auth/user-context.service.ts
import { Injectable, Scope, Inject } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { Request } from 'express';

@Injectable({ scope: Scope.REQUEST })
export class UserContextService {
  constructor(@Inject(REQUEST) private readonly request: Request) {}

  getUserId(): string {
    const userId = (this.request as any).user?.sub;
    if (!userId) {
      return 'system'; // Default value when no user context is available
    }
    return userId;
  }
}