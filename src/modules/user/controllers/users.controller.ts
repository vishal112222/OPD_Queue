import { Controller, Post, Get, Put, Param, Body } from '@nestjs/common';
import { UserService } from '../services/user.service';
import { UserDto } from '../dtos/userdto';
import UserPolicy from "../policy/user.policy"

@Controller('users') // This sets the base route for the controller
export class UsersController {
  constructor(private readonly userService: UserService) {}

  // Endpoint to get a user by ID
  @Get(':id')
  async getUser(@Param('id') id: string): Promise<UserDto> {
    return await this.userService.findUserById(id);
  }

  // Endpoint to find a user by email
  @Get('email/:email')
  async getUserByEmail(@Param('email') email: string): Promise<UserDto> {
    return await this.userService.findByEmail(email);
  }

  @Post("createuser")
  async createUser(@Body() userDto: UserDto): Promise<UserDto>
  {
    const dataUser = UserPolicy.create(userDto); // Roles and Permissions
    console.log("datauser controller", dataUser)
    return await this.userService.createUser(dataUser)
  }

  @Post("updateuser") 
  async updateUser(@Body() userDto: UserDto): Promise<UserDto>
  {
    const dataUser = UserPolicy.update(userDto);
    return await this.userService.updateUser(dataUser)
  }

}
