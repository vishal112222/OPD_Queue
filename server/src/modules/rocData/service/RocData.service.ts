import { Injectable, Inject } from "@nestjs/common";
import { BaseService } from "src/core/service/base.service";
import { InjectConnection } from "@nestjs/mongoose";
import { Connection } from "mongoose";
import { DATABASE_CONSTANTS } from "src/core/database/constant";
import { RocDataDTO } from "../dtos/rocData.dto";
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
  ): Promise<RocDataDTO[]> {
    
    let filter: any = {
      projectId,
      reqNo,
      subReqNo,
      controlNo
    };
    return this.rocDataDao.find(filter);
  }

  async getDeviceData(projectId: string) {
    const deviceInfo = await this.rocDataDao.aggregate([
      { $match: { projectId } },
      {
        $group: {
          _id: '$deviceType',
          deviceRefs: { $push: '$deviceRef' },
        },
      },
      {
        $project: {
          _id: 0,
          category: '$_id',
          deviceRef: {
            $sortArray: {
              input: '$deviceRefs',
              sortBy: 1,
            },
          },
        },
      },
    ]);
  
    if (!deviceInfo || deviceInfo.length === 0) {
      return {
        deviceInfo: [],
        defaultControl: null,
      };
    }
    const firstCategory = deviceInfo[0];
    const firstDeviceRef = firstCategory.deviceRef?.[0];
  
    if (!firstDeviceRef) {
      return {
        deviceInfo,
        defaultControl: null,
      };
    }
  
    const [defaultDoc] = await this.rocDataDao.aggregate([
      {
        $match: {
          projectId,
          deviceType: firstCategory.category,
          deviceRef: firstDeviceRef,
        },
      },
      { $limit: 1 },
      {
        $project: {
          req: '$reqNo',
          subReq: '$subReqNo',
          controlNumb: '$controlNo',
          category: '$deviceType',
          deviceRef: '$deviceRef',
          controlData: {
            QstnrName: '$qstnrName',
            Stakeholder: '$stakeholder',
          },
        },
      },
    ]);
  
    return {
      deviceInfo,
      defaultControl: defaultDoc || null,
    };
  }

  async getDeviceDataRef(projectId: string, deviceType: string, deviceRef: string) {
    const pipeline = [
      {
        $match: {
          projectId,
          deviceType,
          deviceRef
        }
      },
      {
        $group: {
          _id: "$subReqNo",
          controls: { $push: "$controlNo" }
        }
      },
      {
        $project: {
          _id: 0,
          subReq: "$_id",
          controls: 1
        }
      },
      {
        $sort: {
          subReq: 1
        }
      }
    ];
  
    const result = await this.rocDataDao.aggregate(pipeline);
    return result;
  }

  async getDeviceDataControl(projectId: string,deviceType:string,deviceRef:string,subReqNo: string,controlNo: string){
    const filter = {
      projectId,
      deviceType,
      deviceRef,
      subReqNo,
      controlNo
    }
    const response = await this.rocDataDao.find(filter);
    return response;
  }

  async getAEDataControl(projectId: string) {
    const docs = await this.rocDataDao.aggregate([
      { $match: { projectId } },
      { $sort: { _id: 1 } },
      {
        $project: {
          primaryAEStakeholder: 1,
          reqNo: 1,
          subReqNo: 1,
          controlNo: 1,
          qstnrName: 1,
          stakeholder: 1,
          deviceType: 1,
          deviceRef: 1,
          qstnDesc: 1,
          response: 1
        },
      },
    ]);
  
    if (!docs.length) {
      return {
        primaryAEStakeholder: [],
        firstData: null,
      };
    }
    const uniqueStakeholders: string[] = [];
    const seen = new Set<string>();
    let firstData: any = null;
  
    for (const doc of docs) {
      const stakeholder = doc.primaryAEStakeholder;
      if (stakeholder && !seen.has(stakeholder)) {
        seen.add(stakeholder);
        uniqueStakeholders.push(stakeholder);

        if (!firstData) {
          firstData = doc;
        }
      }
    }
  
    return {
      primaryAEStakeholder: uniqueStakeholders,
      firstData,
    };
  }

  async getAEDataControlData(projectId: string, primaryAEStakeholder: string) {
    const filter = { projectId, primaryAEStakeholder };
    const flatData = await this.rocDataDao.find(filter);
  
    const groupedData = flatData.reduce((acc, item) => {
      const subReq = acc.find(sub => sub.title === item.subReqNo);
  
      if (subReq) {
        if (!subReq.controls.some(ctrl => ctrl.title === item.controlNo)) {
          subReq.controls.push({ title: item.controlNo });
        }
      } else {
        acc.push({
          title: item.subReqNo,
          controls: [{ title: item.controlNo }]
        });
      }
  
      return acc;
    }, [] as { title: string; controls: { title: string }[] }[]);
  
    return {
      flatData,
      groupedData
    };
  }

  async getAEDataSubControlData(projectId: string, primaryAEStakeholder: string,subReqNo: string,controlNo: string) {
    const filter = { projectId, primaryAEStakeholder,subReqNo,controlNo };
    return await this.rocDataDao.find(filter)
    
  }
  

}
