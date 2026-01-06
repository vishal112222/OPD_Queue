import { Injectable } from '@nestjs/common';
import { RedisService } from './redis.service';

@Injectable()
export class TokenBlacklistService {
  constructor(private readonly redisService: RedisService) {}

  async blacklist(jti: string, exp: number) {
    const ttl = exp - Math.floor(Date.now() / 1000);
    if (ttl > 0) {
      await this.redisService.client.set(
        `bl:${jti}`,
        'revoked',
        'EX',
        ttl,
      );
    }
  }

  async isBlacklisted(jti: string): Promise<boolean> {
    const exists = await this.redisService.client.exists(`bl:${jti}`);
    return exists === 1;
  }
}
