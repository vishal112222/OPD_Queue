import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "src/core/guards/jwt-auth.guard";
import { PermissionsGuard } from "src/core/guards/permissions.guards";
import { RocService } from "../service/Roc.service";
import { RocDTO } from "../dtos/roc.dto";

@Controller("roc")
export class RocController {
  constructor(private readonly rocService: RocService) {}

  @UseGuards(JwtAuthGuard,PermissionsGuard)
  @Post("assessment")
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

  @UseGuards(JwtAuthGuard,PermissionsGuard)
  @Delete(':id')
  async deleteRoc(@Param('id') id: string): Promise<{ success: boolean; message: string }> {
    return await this.rocService.delete(id);
  }

  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Get('req-/:projectId/:reqNo/:subReqNo/:controlNo')
  async getUniqueReqNos(@Param('projectId') projectId: string,
  @Param('reqNo') reqNo: string,
  @Param('subReqNo') subReqNo: string,
  @Param('controlNo') controlNo: string): Promise<RocDTO[]> {
    return await this.rocService.getData(projectId, reqNo, subReqNo, controlNo);
  }

  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Get('device-/:projectId')
  async getDeviceReferences(@Param('projectId') projectId: string) {
    return await this.rocService.getDeviceData(projectId);
  }

  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Get('device-/:projectId/:device/:deviceRef')
  async getDevice(@Param('projectId') projectId: string,
  @Param('device') device: string,
  @Param('deviceRef') deviceRef: string) {
    return await this.rocService.getDeviceDataRef(projectId,device,deviceRef);
  }

  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Get('device-/:projectId/:device/:deviceRef/:subReqNo/:controlNo')
  async getDeviceControl(@Param('projectId') projectId: string,
  @Param('device') device: string,
  @Param('deviceRef') deviceRef: string,
  @Param('subReqNo') subReqNo: string,
  @Param('controlNo') controlNo: string) {
    return await this.rocService.getDeviceDataControl(projectId,device,deviceRef,subReqNo,controlNo);
  }
}