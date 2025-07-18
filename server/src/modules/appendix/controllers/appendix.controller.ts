import { 
  Body, 
  Controller, 
  Delete, 
  Get, 
  Param, 
  Patch, 
  Post, 
  Put, 
  Query, 
  UseGuards 
} from "@nestjs/common";
import { JwtAuthGuard } from "src/core/guards/jwt-auth.guard";
import { PermissionsGuard } from "src/core/guards/permissions.guards";
import { AppendixService } from "../service/appendix.service";
import { 
  AppendixADTO, 
  AppendixAResponseDto 
} from "../dtos/appendix-a.dto";
import { 
  AppendixCDTO, 
  AppendixCResponseDto 
} from "../dtos/appendix-c.dto";
import { 
  AppendixEDTO, 
  AppendixEResponseDto 
} from "../dtos/appendix-e.dto";

@Controller("appendix")
export class AppendixController {
  constructor(private readonly appendixService: AppendixService) {}

  // CREATE OPERATIONS
  @Post("create-appendix-a")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async createAppendixA(@Body() appendixData: AppendixADTO): Promise<{ message: string; appendix: AppendixAResponseDto }> {
    return await this.appendixService.createAppendixA(appendixData);
  }

  @Post("create-appendix-c")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async createAppendixC(@Body() appendixData: AppendixCDTO): Promise<{ message: string; appendix: AppendixCResponseDto }> {
    return await this.appendixService.createAppendixC(appendixData);
  }

  @Post("create-appendix-e")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async createAppendixE(@Body() appendixData: AppendixEDTO): Promise<{ message: string; appendix: AppendixEResponseDto }> {
    return await this.appendixService.createAppendixE(appendixData);
  }

  // UPDATE OPERATIONS (Full replacement)
  @Patch("update-appendix-a/:id")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async updateAppendixA(
    @Param("id") id: string,
    @Body() appendixData: AppendixADTO
  ): Promise<{ message: string; appendix: AppendixAResponseDto }> {
    return await this.appendixService.updateAppendixA(id, appendixData);
  }

  @Patch("update-appendix-c/:id")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async updateAppendixC(
    @Param("id") id: string,
    @Body() appendixData: AppendixCDTO
  ): Promise<{ message: string; appendix: AppendixCResponseDto }> {
    return await this.appendixService.updateAppendixC(id, appendixData);
  }

  @Patch("update-appendix-e/:id")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async updateAppendixE(
    @Param("id") id: string,
    @Body() appendixData: AppendixEDTO
  ): Promise<{ message: string; appendix: AppendixEResponseDto }> {
    return await this.appendixService.updateAppendixE(id, appendixData);
  }

  // PUT OPERATIONS (Replace entire resource)
  @Put("replace-appendix-a/:id")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async putAppendixA(
    @Param("id") id: string,
    @Body() appendixData: AppendixADTO
  ): Promise<{ message: string; appendix: AppendixAResponseDto }> {
    return await this.appendixService.putAppendixA(id, appendixData);
  }

  @Put("replace-appendix-c/:id")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async putAppendixC(
    @Param("id") id: string,
    @Body() appendixData: AppendixCDTO
  ): Promise<{ message: string; appendix: AppendixCResponseDto }> {
    return await this.appendixService.putAppendixC(id, appendixData);
  }

  @Put("replace-appendix-e/:id")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async putAppendixE(
    @Param("id") id: string,
    @Body() appendixData: AppendixEDTO
  ): Promise<{ message: string; appendix: AppendixEResponseDto }> {
    return await this.appendixService.putAppendixE(id, appendixData);
  }

  // PATCH OPERATIONS (Partial updates)
  @Patch("patch-appendix-a/:id")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async patchAppendixA(
    @Param("id") id: string,
    @Body() partialData: Partial<AppendixADTO>
  ): Promise<{ message: string; appendix: AppendixAResponseDto }> {
    return await this.appendixService.patchAppendixA(id, partialData);
  }

  @Patch("patch-appendix-c/:id")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async patchAppendixC(
    @Param("id") id: string,
    @Body() partialData: Partial<AppendixCDTO>
  ): Promise<{ message: string; appendix: AppendixCResponseDto }> {
    return await this.appendixService.patchAppendixC(id, partialData);
  }

  @Patch("patch-appendix-e/:id")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async patchAppendixE(
    @Param("id") id: string,
    @Body() partialData: Partial<AppendixEDTO>
  ): Promise<{ message: string; appendix: AppendixEResponseDto }> {
    return await this.appendixService.patchAppendixE(id, partialData);
  }

  // READ OPERATIONS
  @Get("get-appendix/:id")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async getAppendixById(
    @Param("id") id: string
  ): Promise<AppendixAResponseDto | AppendixCResponseDto | AppendixEResponseDto> {
    return await this.appendixService.getAppendixById(id);
  }

  @Get("get-appendices-by-project/:projectId")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async getAppendixByProjectId(
    @Param("projectId") projectId: string
  ): Promise<(AppendixAResponseDto | AppendixCResponseDto | AppendixEResponseDto)[]> {
    return await this.appendixService.getAppendixByProjectId(projectId);
  }

  @Get("get-appendix-by-type/:projectId/:appendixType")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async getAppendixByProjectIdAndType(
    @Param("projectId") projectId: string,
    @Param("appendixType") appendixType: string
  ): Promise<AppendixAResponseDto | AppendixCResponseDto | AppendixEResponseDto | null> {
    return await this.appendixService.getAppendixByProjectIdAndType(projectId, appendixType);
  }

  @Get("get-appendices-by-type/:appendixType")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async getAppendicesByType(
    @Param("appendixType") appendixType: string
  ): Promise<(AppendixAResponseDto | AppendixCResponseDto | AppendixEResponseDto)[]> {
    return await this.appendixService.getAppendicesByType(appendixType);
  }

  @Get("get-all-appendices")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async getAllAppendices(): Promise<(AppendixAResponseDto | AppendixCResponseDto | AppendixEResponseDto)[]> {
    return await this.appendixService.getAllAppendices();
  }

  @Get("get-appendices-with-pagination")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async getAppendicesWithPagination(
    @Query("page") page: number = 1,
    @Query("limit") limit: number = 10,
    @Query("filter") filter: string = "{}"
  ): Promise<{ 
    data: (AppendixAResponseDto | AppendixCResponseDto | AppendixEResponseDto)[]; 
    total: number; 
    page: number; 
    limit: number; 
  }> {
    const parsedFilter = JSON.parse(filter);
    return await this.appendixService.getAppendicesWithPagination(page, limit, parsedFilter);
  }

  // DELETE OPERATION
  @Delete("delete-appendix/:id")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async deleteAppendix(
    @Param("id") id: string
  ): Promise<{ message: string }> {
    return await this.appendixService.deleteAppendix(id);
  }

  // BULK OPERATIONS
  @Post("bulk-create-appendices")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async bulkCreateAppendices(
    @Body() appendices: (AppendixADTO | AppendixCDTO | AppendixEDTO)[]
  ): Promise<{ message: string; created: number }> {
    return await this.appendixService.bulkCreateAppendices(appendices);
  }

  @Patch("bulk-update-appendices")
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async bulkUpdateAppendices(
    @Body() updates: { id: string; data: Partial<AppendixADTO | AppendixCDTO | AppendixEDTO> }[]
  ): Promise<{ message: string; updated: number }> {
    return await this.appendixService.bulkUpdateAppendices(updates);
  }
}