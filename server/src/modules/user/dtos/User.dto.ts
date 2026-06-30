import { UserRole } from "@prisma/client";

export class UserDTO {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole | string;
  isActive: boolean;
  createDtTime?: Date;
  updateDtTime?: Date;
}
