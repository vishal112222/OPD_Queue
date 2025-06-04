import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "src/core/guards/jwt-auth.guard";
import { PermissionsGuard } from "src/core/guards/permissions.guards";
import { RocAssetControlQstnService } from "../service/rocAssetControlQstn.service";
import { RocAssetControlQstnDTO } from "../dtos/rocAssetControlQstn.dto";

@Controller("rocAssetControlQstn")
export class RocAssetControlQstnController {
  constructor(private readonly rocAssetControlService: RocAssetControlQstnService) {}

  @UseGuards(JwtAuthGuard,PermissionsGuard)
  @Post("RocAssetControl-create")
  async createRocAssetControl(@Body() dto: RocAssetControlQstnDTO): Promise<RocAssetControlQstnDTO> {
    return await this.rocAssetControlService.create(dto);
  }

}