import { Injectable } from '@nestjs/common';

@Injectable()
export class TokenBlacklistService {
  private readonly blacklistSet = new Set<string>();

  async blacklist(jti: string, exp: number) {
    const ttl = exp - Math.floor(Date.now() / 1000);
    if (ttl > 0) {
      this.blacklistSet.add(jti);
      // Clean up token after expiration to prevent memory leak
      setTimeout(() => {
        this.blacklistSet.delete(jti);
      }, ttl * 1000);
    }
  }

  async isBlacklisted(jti: string): Promise<boolean> {
    return this.blacklistSet.has(jti);
  }
}
