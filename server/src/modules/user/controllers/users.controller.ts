import { Controller, Post, Get, Param, Body, UseGuards } from "@nestjs/common";
import { UserService } from "../services/user.service";
import { User } from "../models/user.model";
import { UserDto } from "../dtos/User.dto";
import { PermissionsGuard } from "src/core/guards/permissions.guards";

@Controller("users") // This sets the base route for the controller
export class UsersController {
  constructor(private readonly userService: UserService) {}

  // Endpoint to get a user by ID
  @Get(":id")
  async getUser(@Param("id") id: string): Promise<User> {
    return await this.userService.findUserById(id);
  }

  // Endpoint to find a user by email
  @Get("email/:email")
  async getUserByEmail(@Param("email") email: string): Promise<User> {
    return await this.userService.findUserByEmail(email);
  }

  @Post("createuser")
  @UseGuards(PermissionsGuard)
  async createUser(@Body() userDto: UserDto): Promise<User> {
    return await this.userService.createUser(userDto);
  }

  @Post("updateuser")
  async updateUser(@Body() userDto: UserDto): Promise<User> {
    //const dataUser = UserPolicy.update(userDto);
    return await this.userService.updateUser(userDto);
  }
}
