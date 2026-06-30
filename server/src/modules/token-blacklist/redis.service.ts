import { Injectable, OnModuleDestroy } from '@nestjs/common';

@Injectable()
export class RedisService implements OnModuleDestroy {
  public readonly client: any = null;

  constructor() {
    // Redis connection disabled as per user request.
  }

  onModuleDestroy() {
    // No-op
  }
}
