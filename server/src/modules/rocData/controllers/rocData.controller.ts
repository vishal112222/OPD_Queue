import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "src/core/guards/jwt-auth.guard";
import { PermissionsGuard } from "src/core/guards/permissions.guards";
import { RocDataService } from "../service/RocData.service";
import { RocDataDTO } from "../dtos/RocData.dto";

@Controller("roc-data")
export class RocDataController {
  constructor(private readonly rocDataService: RocDataService) {}

  @UseGuards(JwtAuthGuard,PermissionsGuard)
  @Post("assessment")
  async createRocData(@Body() dto: RocDataDTO): Promise<RocDataDTO> {
    return await this.rocDataService.create(dto);
  }

  @UseGuards(JwtAuthGuard,PermissionsGuard)
  @Patch(':id')
  async updateRocData(
    @Param('id') id: string,
    @Body() dto: Partial<RocDataDTO>
  ): Promise<RocDataDTO> {
    return await this.rocDataService.update(id, dto);
  }

  @UseGuards(JwtAuthGuard,PermissionsGuard)
  @Delete(':id')
  async deleteRocData(@Param('id') id: string): Promise<{ success: boolean; message: string }> {
    return await this.rocDataService.delete(id);
  }

  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Get('req-data/:projectId/:reqNo/:subReqNo/:controlNo/:sortBy/:phaseType')
  async getUniqueReqNos(@Param('projectId') projectId: string,
  @Param('reqNo') reqNo: string,
  @Param('subReqNo') subReqNo: string,
  @Param('controlNo') controlNo: string,
  @Param('sortBy') sortBy: string,
  @Param('phaseType') phaseType: string): Promise<RocDataDTO[]> {
    return await this.rocDataService.getData(projectId, reqNo, subReqNo, controlNo,sortBy,phaseType);
  }

  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Get('data/:projectId/:reqNo')
  async getDataByProjectAndReqNo(
    @Param('projectId') projectId: string,
    @Param('reqNo') reqNo: string,
  ) {
    return await this.rocDataService.getDataByProjectAndReqNo(projectId, reqNo);
  }



}