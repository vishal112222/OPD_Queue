import { Injectable, Inject } from "@nestjs/common";
import { BaseService } from "src/core/service/base.service";
import { InjectConnection } from "@nestjs/mongoose";
import { Connection } from "mongoose";
import { Transactional } from "src/core/decorators/transaction-decorator";
import { ClientDTO } from "../dto/client.dto";
import { DATABASE_CONSTANTS } from "src/core/database/constant";
import { UserStatus } from "src/modules/authentication/Constant";
import { ClientDAO } from "../dao/client.dao";
import { updateClientDTO } from "../dto/updateClient.dto";
import { ClientServiceInterface } from "./client.interface";
@Injectable()
export class ClientService extends BaseService implements ClientServiceInterface {
  constructor(
    @InjectConnection() connection: Connection,
    @Inject(DATABASE_CONSTANTS.CLIENT_DAO) private readonly clientDao: ClientDAO,
  ) {
    super(connection);
  }

  @Transactional()
  async createClient(clientData: ClientDTO): Promise<ClientDTO> {
  if(!clientData.status)
  {
    clientData.status = UserStatus.Active;
  }
  return this.clientDao.create(clientData);
  }

  async updateClient(id: string,clientData: updateClientDTO) {
  return await this.clientDao.update(id, clientData);
  }

  @Transactional()
  async deleteClient(id: string): Promise<{ success: boolean; message: string }> {
    const deleted: ClientDTO = await this.clientDao.update(id, {status: UserStatus.InActive} )

    if (deleted) {
      return {
        success: true,
        message: "Client deleted successfully.",
      };
    }
  }

  async allClient(): Promise<ClientDTO[]>
  {
    return await this.clientDao.findAll();
  }

  async getClientById(id:string): Promise<ClientDTO>
  {
    return await this.clientDao.findById(id);
  }

}
