import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UploadedFile, UseGuards, UseInterceptors } from "@nestjs/common";
import { ClientService } from "../services/client.service";
import { JwtAuthGuard } from "src/core/guards/jwt-auth.guard";
import { PermissionsGuard } from "src/core/guards/permissions.guards";
import { AuthenticatedRequest } from "src/modules/user/customTypes";
import { Permissions } from "src/core/guards/permissions.guards";
import { ClientDTO } from "../dto/client.dto";
import { updateClientDTO } from "../dto/updateClient.dto";
import { QueryOptions } from "src/core/database/query-options.interface";

@Controller("client") // This sets the base route for the controller
export class ClientController {
  constructor(private readonly clientService: ClientService) {}

  @Permissions("ClientManagement")
  @Post("createclient")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async createClient(@Body() clientDTO: ClientDTO): Promise<{message: string,client: ClientDTO}> {
    console.log("clientDTO",clientDTO)
    return await this.clientService.createClient(clientDTO);
      
  }

  @Permissions("ClientManagement")
  @Patch("updateclient/:id")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async updateClient(
    @Param("id") id: string, 
    @Body() userDto: updateClientDTO
  ): Promise<{message: string,client: ClientDTO}> {
    return await this.clientService.updateClient(id, userDto);
  }

  @Permissions("ClientManagement")
  @Delete("deleteclient/:id")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async deleteClient(
    @Param("id") id: string
  ): Promise<{ success: boolean; message: string }> {
    return await this.clientService.deleteClient(id);
  }

  @Permissions("ClientManagement")
  @Get("all-client")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async allClient(@Query() query: Partial<QueryOptions>): Promise<{clients: ClientDTO[]}>{
    return await this.clientService.allClient(query);
  }

  @Permissions("ClientManagement")
  @Get("assessed-entity/:clientId")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async getAssessedEntity(@Param("clientId") clientId: string) {
    return [
      {
        pocEmail: "example@example.com",
        pocName: "John Doe",
        pocPhoneNumber: "1234567890", // Keep as string if it's not used for calculations
        assessedEntityname: "Default Entity",
        assessedDba: "Default DBA",
        assessedWebsiteLink: "https://www.example.com"
      }
    ];
  }


}