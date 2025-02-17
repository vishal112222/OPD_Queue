import { Injectable, NotFoundException, ConflictException,Inject } from '@nestjs/common';
import { UserDto } from '../dtos/userdto';
import { UserDocument, User } from '../models/user.model';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RegisterRequestDto, RegisterResponseDto } from 'src/modules/authentication/dtos/RegisterDtos';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>, // Inject the Mongoose model
  ) {}

  // Create a new user
  async createUser(registerRequestDto: RegisterRequestDto): Promise<UserDto> {
    console.log("service called service", registerRequestDto)
    console.log({ email: registerRequestDto.email });
    const existingUser = await this.userModel.findOne({ email: registerRequestDto.email });
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    const savedUser = await this.userModel.create(registerRequestDto);
    console.log('Created User Instance:', savedUser);
    
    return savedUser.toObject() as UserDto;
  }

  // Update user information
  async updateUser(userDto: Partial<UserDto>): Promise<UserDto> {
    const user = await this.userModel.findByIdAndUpdate(userDto.id, userDto, {
      new: true, // Return the updated document
      runValidators: true, // Validate the updated fields
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user.toObject() as UserDto; // Convert to UserDto
  }

  // Find a user by ID
  async findById(userId: string): Promise<UserDto> {
    const user = await this.userModel.findById(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user.toObject() as UserDto; // Convert to UserDto
  }

  // Find a user by email
  async findByEmail(email: string): Promise<UserDto> {
    const user = await this.userModel.findOne({ email });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user.toObject() as UserDto; // Convert to UserDto
  }
}
