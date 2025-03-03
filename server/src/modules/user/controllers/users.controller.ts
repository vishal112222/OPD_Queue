import { Controller, Post, Get, Param, Body, UseGuards, Patch, Delete, Req } from "@nestjs/common";
import { UserService } from "../services/user.service";
import { User } from "../models/user.model";
import { UserDto } from "../dtos/User.dto";
import { PermissionsGuard } from "src/core/guards/permissions.guards";
import { JwtAuthGuard } from "src/core/guards/jwt-auth.guard";
import { updateUserDto } from "../dtos/updateUser.dto";
import { AuthenticatedRequest } from "../customTypes";
@Controller("users") // This sets the base route for the controller
export class UsersController {
  constructor(private readonly userService: UserService) {}

  // Endpoint to get a user by ID
  @Get("by-id/:id")
  async getUser(@Param("id") id: string): Promise<User> {
    return await this.userService.findUserById(id);
  }

  // Endpoint to find a user by email
  @Get("email/:email")
  async getUserByEmail(@Param("email") email: string): Promise<User> {
    return await this.userService.findUserByEmail(email);
  }

  @Post("createuser")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async createUser(@Body() userDto: UserDto,@Req() request: AuthenticatedRequest): Promise<User> {
    console.log("user data show ", request)
    return await this.userService.createUser(userDto,request);
  }

  @Patch("updateuser/:id")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async updateUser(
    @Param("id") id: string, 
    @Body() userDto: updateUserDto
  ): Promise<User> {
    return await this.userService.updateUser(id, userDto);
  }

  @Delete("deleteuser/:id")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async deleteUser(
    @Param("id") id: string
  ): Promise<{ success: boolean; message: string }> {
    return await this.userService.deleteUser(id);
  }

  @Get("search")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async allUser(): Promise<User[]>{
    return await this.userService.allUser();
  }
}
