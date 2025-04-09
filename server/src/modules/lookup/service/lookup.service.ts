import { Injectable, Inject } from "@nestjs/common";
import { BaseService } from "src/core/service/base.service";
import { InjectConnection } from "@nestjs/mongoose";
import { Connection } from "mongoose";
import { Transactional } from "src/core/decorators/transaction-decorator";
import { DATABASE_CONSTANTS } from "src/core/database/constant";
import { LookupDAO } from "../dao/lookup.dao";
import { LookupDTO } from "../dtos/lookup.dto";

@Injectable()
export class LookupService extends BaseService {
  constructor(
    @InjectConnection() connection: Connection,
    @Inject(DATABASE_CONSTANTS.LOOKUP_DAO) private readonly lookupDAO: LookupDAO,
  ) {
    super(connection);
  }

  async createLookup(lokkupData: LookupDTO) {
  const response = await this.lookupDAO.create(lokkupData)
  if(response)
  {
    return { message: "Lookup Inserted successfully", lookupId: response.id}
  }
  
  }

  async getLookupByCategory(category:string){
    const filter = {
        category:category
    }
    return await this.lookupDAO.find(filter)
  
  }

}
