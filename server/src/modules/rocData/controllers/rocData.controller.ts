import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "src/core/guards/jwt-auth.guard";
import { PermissionsGuard } from "src/core/guards/permissions.guards";
import { RocDataService } from "../service/RocData.service";
import { RocDataDTO } from "../dtos/rocData.dto";

@Controller("roc-data")
export class RocDataController {
  constructor(private readonly rocDataService: RocDataService) {}

  @UseGuards(JwtAuthGuard,PermissionsGuard)
  @Post("roc-assessment")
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
  @Get('req-data/:projectId/:reqNo/:subReqNo/:controlNo')
  async getUniqueReqNos(@Param('projectId') projectId: string,
  @Param('reqNo') reqNo: string,
  @Param('subReqNo') subReqNo: string,
  @Param('controlNo') controlNo: string): Promise<RocDataDTO[]> {
    return await this.rocDataService.getData(projectId, reqNo, subReqNo, controlNo);
  }

  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Get('device-data/:projectId')
  async getDeviceReferences(@Param('projectId') projectId: string) {
    return await this.rocDataService.getDeviceData(projectId);
  }

  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Get('device-data/:projectId/:device/:deviceRef')
  async getDeviceData(@Param('projectId') projectId: string,
  @Param('device') device: string,
  @Param('deviceRef') deviceRef: string) {
    return await this.rocDataService.getDeviceDataRef(projectId,device,deviceRef);
  }

  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Get('device-data/:projectId/:device/:deviceRef/:subReqNo/:controlNo')
  async getDeviceDataControl(@Param('projectId') projectId: string,
  @Param('device') device: string,
  @Param('deviceRef') deviceRef: string,
  @Param('subReqNo') subReqNo: string,
  @Param('controlNo') controlNo: string) {
    return await this.rocDataService.getDeviceDataControl(projectId,device,deviceRef,subReqNo,controlNo);
  }

  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Get('ae-data/:projectId')
  async getAEInternalAssesor(@Param('projectId') projectId: string) {
    return await this.rocDataService.getAEDataControl(projectId);
  }

  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Get('ae-data/:projectId/:AEInternalAssesor')
  async getAEInternalAssesorData(@Param('projectId') projectId: string,
  @Param('AEInternalAssesor') AEInternalAssesor: string) {
    return await this.rocDataService.getAEDataControlData(projectId,AEInternalAssesor);
  }

  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Get('ae-data/:projectId/:AEInternalAssesor/:subReq/:controlNo')
  async getAEInternalAssesorControlData(@Param('projectId') projectId: string,
  @Param('AEInternalAssesor') AEInternalAssesor: string,
  @Param('subReq') subReq: string,
  @Param('controlNo') controlNo: string) {
    return await this.rocDataService.getAEDataSubControlData(projectId,AEInternalAssesor,subReq,controlNo);
  }

  // @UseGuards(JwtAuthGuard, PermissionsGuard)
  // @Get('data/:projectId/:reqNo')
  // async getDataByProjectAndReqNo(
  //   @Param('projectId') projectId: string,
  //   @Param('reqNo') reqNo: string,
  // ) {
  //   return await this.rocDataService.getDataByProjectAndReqNo(projectId, reqNo);
  // }



}