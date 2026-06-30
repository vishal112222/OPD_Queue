import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/core/database/prisma.service";
import { UserRole } from "@prisma/client";
import { UserDTO } from "../dtos/User.dto";
import { IUserDAO } from "./user-dao.interface";
import bcrypt from "bcryptjs";

@Injectable()
export class UserDAO implements IUserDAO {
  constructor(private readonly prisma: PrismaService) {}

  private toDTO(user: {
    id: string;
    name: string;
    email: string;
    passwordHash: string;
    role: UserRole;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
  }): UserDTO {
    const dto = new UserDTO();
    dto.id = user.id;
    dto.name = user.name;
    dto.email = user.email;
    dto.password = user.passwordHash;
    dto.role = user.role;
    dto.isActive = user.isActive;
    dto.createDtTime = user.createdAt;
    dto.updateDtTime = user.updatedAt;
    return dto;
  }

  async create(data: Partial<UserDTO>): Promise<UserDTO> {
    const user = await this.prisma.user.create({
      data: {
        name: data.name!,
        email: data.email!,
        passwordHash: data.password!,
        role: (data.role as UserRole) ?? UserRole.DOCTOR,
        isActive: data.isActive ?? true,
      },
    });
    return this.toDTO(user);
  }

  async findById(id: string): Promise<UserDTO | null> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    return user ? this.toDTO(user) : null;
  }

  async findByEmail(email: string): Promise<UserDTO | null> {
    const user = await this.prisma.user.findUnique({ where: { email } });
    return user ? this.toDTO(user) : null;
  }

  async update(id: string, data: Partial<UserDTO>): Promise<UserDTO | null> {
    const user = await this.prisma.user.update({
      where: { id },
      data: {
        ...(data.name !== undefined && { name: data.name }),
        ...(data.email !== undefined && { email: data.email }),
        ...(data.password !== undefined && { passwordHash: data.password }),
        ...(data.role !== undefined && { role: data.role as UserRole }),
        ...(data.isActive !== undefined && { isActive: data.isActive }),
      },
    });
    return this.toDTO(user);
  }

  async findAll(): Promise<UserDTO[]> {
    const users = await this.prisma.user.findMany({ orderBy: { createdAt: "desc" } });
    return users.map((u) => this.toDTO(u));
  }

  async validateCredentials(
    email: string,
    password: string,
  ): Promise<UserDTO | null> {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user || !user.isActive) return null;

    const isValid = await bcrypt.compare(password, user.passwordHash);
    return isValid ? this.toDTO(user) : null;
  }
}
