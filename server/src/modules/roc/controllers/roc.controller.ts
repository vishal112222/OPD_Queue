import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "src/core/guards/jwt-auth.guard";
import { PermissionsGuard } from "src/core/guards/permissions.guards";
import { RocService } from "../service/Roc.service";
import { RocDTO } from "../dtos/roc.dto";

@Controller("roc")
export class RocController {
  constructor(private readonly rocService: RocService) {}

  @UseGuards(JwtAuthGuard,PermissionsGuard)
  @Post("create-roc")
  async createRoc(@Body() dto: RocDTO): Promise<RocDTO> {
    return await this.rocService.create(dto);
  }

  @UseGuards(JwtAuthGuard,PermissionsGuard)
  @Patch(':id')
  async updateRoc(
    @Param('id') id: string,
    @Body() dto: Partial<RocDTO>
  ): Promise<RocDTO> {
    return await this.rocService.update(id, dto);
  }
}