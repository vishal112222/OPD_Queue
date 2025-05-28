import { Injectable, Inject } from "@nestjs/common";
import { BaseService } from "src/core/service/base.service";
import { InjectConnection } from "@nestjs/mongoose";
import { Connection } from "mongoose";
import { Transactional } from "src/core/decorators/transaction-decorator";
import { ClientDTO } from "../dto/client.dto";
import { DATABASE_CONSTANTS } from "src/core/database/constant";
import { UserStatus } from "src/modules/authentication/Constant";
import { ClientDAO } from "../dao/Client.dao";
import { UpdateClientDTO } from "../dto/updateClient.dto";
import { ClientServiceInterface } from "./client.interface";
import {
  DEFAULT_QUERY_OPTIONS,
  QueryOptions,
} from "src/core/database/query-options.interface";
@Injectable()
export class ClientService
  extends BaseService
  implements ClientServiceInterface
{
  constructor(
    @InjectConnection() connection: Connection,
    @Inject(DATABASE_CONSTANTS.CLIENT_DAO) private readonly clientDao: ClientDAO
  ) {
    super(connection);
  }

  @Transactional()
  async createClient(
    clientData: ClientDTO
  ): Promise<{ message: string; client: ClientDTO }> {
    if (!clientData.status) {
      clientData.status = UserStatus.Active;
    }
    const response = await this.clientDao.create(clientData);

    return { message: "Client Created Succesfully", client: response };
  }

  async updateClient(id: string, clientData: UpdateClientDTO) {
    const response = await this.clientDao.update(id, clientData);
    return { message: "Client Updated successfully", client: response };
  }

  @Transactional()
  async deleteClient(
    id: string
  ): Promise<{ success: boolean; message: string }> {
    const deleted: ClientDTO = await this.clientDao.update(id, {
      status: UserStatus.InActive,
    });

    if (deleted) {
      return {
        success: true,
        message: "Client deleted successfully.",
      };
    }
  }

  async allClient(options: QueryOptions): Promise<{
    clients: ClientDTO[];
    currentPage?: number;
    totalPages?: number;
    totalCount?: number;
  }> {
    const isPaginated = options.limit !== undefined || options.page !== undefined;
  
    const limit = options.limit ?? DEFAULT_QUERY_OPTIONS.limit!;
    const page = options.page ?? 1;
    const skip = options.skip ?? ((page - 1) * limit);
  
    const mergedOptions: QueryOptions = {
      ...DEFAULT_QUERY_OPTIONS,
      ...options,
      limit: isPaginated ? limit : undefined,
      skip: isPaginated ? skip : undefined,
    };
  
    const [clients, totalCount] = await Promise.all([
      this.clientDao.findAll(mergedOptions),
      this.clientDao.count({
        ...options,
        limit: undefined,
        skip: undefined,
        page: undefined,
      }),
    ]);
  
    if (!isPaginated) {
      return { clients };
    }
  
    const totalPages = Math.ceil(totalCount / limit);
  
    return {
      clients,
      currentPage: page,
      totalPages,
      totalCount,
    };
  }
  

  async getClientById(id: string): Promise<ClientDTO> {
    return await this.clientDao.findById(id);
  }

  async getAssessedEntity(id: string) {
    return await this.clientDao.findById(id);
  }
}
