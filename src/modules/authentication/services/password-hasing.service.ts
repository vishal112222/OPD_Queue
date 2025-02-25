import { Injectable } from "@nestjs/common";
import * as bcrypt from "bcryptjs";
import { authConfig } from "src/config/authConfig";

@Injectable()
export class PasswordHashingService {
  async hashPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, authConfig.saltRounds);
  }

  async comparePassword(password: string, hash: string): Promise<boolean> {
    return await bcrypt.compare(password, hash);
  }
}
