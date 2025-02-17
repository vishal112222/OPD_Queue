import { Controller, Post, Get, Put, Param, Body } from '@nestjs/common';
import { UsersService } from '../services/user.service';
import { UserDto } from '../dtos/userdto';
import UserPolicy from "../policy/user.policy"

@Controller('users') // This sets the base route for the controller
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  // Endpoint to get a user by ID
  @Get(':id')
  async getUser(@Param('id') id: string): Promise<UserDto> {
    return await this.userService.findById(id);
  }

  // Endpoint to update user information
  @Put(':id')
  async updateUser(@Param('id') id: string, @Body() userDto: Partial<UserDto>): Promise<UserDto> {
    return await this.userService.updateUser(userDto);
  }

  // Endpoint to find a user by email
  @Get('email/:email')
  async getUserByEmail(@Param('email') email: string): Promise<UserDto> {
    return await this.userService.findByEmail(email);
  }

  @Post("createuser")
  async createUser(@Body() userDto: UserDto): Promise<UserDto>
  {
    const dataUser = UserPolicy.create(userDto);
    console.log("datauser controller", dataUser)
    return await this.userService.createUser(dataUser)
  }

}
