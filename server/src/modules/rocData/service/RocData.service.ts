import { Injectable, Inject, NotFoundException } from "@nestjs/common";
import { BaseService } from "src/core/service/base.service";
import { InjectConnection } from "@nestjs/mongoose";
import { Connection } from "mongoose";
import { DATABASE_CONSTANTS } from "src/core/database/constant";
import { GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { ConfigService } from "@nestjs/config";
import { RocDataDTO } from "../dtos/RocData.dto";
import { TenantContext } from "src/core/contexts/tenant.context";
import { RocDataDAO } from "../dao/RocData.DAO";

@Injectable()
export class RocDataService extends BaseService {


  constructor(
    @InjectConnection() connection: Connection,
    @Inject(DATABASE_CONSTANTS.ROCDATA_DAO)
    private readonly rocDataDao: RocDataDAO,
  ) {
    super(connection);

  }

  async create(data: RocDataDTO): Promise<RocDataDTO> {
    return await this.rocDataDao.create(data);

  }

  async update(id: string, data: Partial<RocDataDTO>): Promise<RocDataDTO> {
    return await this.rocDataDao.update(id, data);
  }

  async delete(id: string): Promise<{ success: boolean; message: string }> {
     await this.rocDataDao.delete(id);
    return { success: true, message: 'RocData entry deleted successfully' };
  }

  async getData(
    projectId: string,
    reqNo: string,
    subReqNo: string,
    controlNo: string,
    sortBy: string,
    phaseType: string
  ): Promise<RocDataDTO[]> {
    
    let filter: any = {
      projectId,
      reqNo,
      subReqNo,
      controlNo
    };
  
    if (sortBy === 'Device') {
      filter = {
        ...filter,
        deviceType: phaseType
      };
    }

    if(sortBy === 'AE Internal Assessors')
    {
      filter = {
        ...filter
      };
    }
  
    return this.rocDataDao.find(filter);
  }

  async getDataByProjectAndReqNo(projectId: string, reqNo: string) {
    const filter = { projectId, reqNo };
    return this.rocDataDao.find(filter); 
  }
  
  
  

}
