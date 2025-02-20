import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { DATABASE_CONSTANTS } from 'src/core/database/constant';

@Injectable()
export class PasswordHashingService {
  

  async hashPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, DATABASE_CONSTANTS.saltRounds);
  }

  async comparePassword(password: string, hash: string): Promise<boolean> {
    return await bcrypt.compare(password, hash);
  }
}
