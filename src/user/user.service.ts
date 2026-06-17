import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schema/user.schema';
import { Model } from 'mongoose';
import { RegisterDto } from '../auth/dto/register.dto';
import { RegisterType } from './types/create.types';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async findByEmail(email: string) {
    let findUser = await this.userModel.findOne({ email });
    return findUser;
  }

  async createUser(registerDto: RegisterType) {
    let find = await this.findByEmail(registerDto.email);
    if (find) {
      throw new ConflictException('Email already registered');
    }
    let newUser = await this.userModel.create(registerDto);
    return newUser.save();
  }

  async allUsers() {
    let users = await this.userModel.find();
    if (users.length == 0) {
      throw new NotFoundException('user not found');
    }
    return users;
  }

  async findById(id: string) {
    let findUser = await this.userModel.findById(id);

    if (!findUser) {
      throw new NotFoundException('user not found');
    }
    return findUser;
  }

  async deleteUser(id: string) {
    let findUser = await this.userModel.findById(id);

    if (!findUser) {
      throw new NotFoundException('user not found');
    }
    let deleteUser = await this.userModel.findByIdAndDelete(id);
    return {
      message: 'user deleted successfully!',
      user: deleteUser,
    };
  }

  async updateUser(id: string, updatedDto: RegisterDto) {
    let findUser = await this.userModel.findById(id);
    if (!findUser) {
      throw new NotFoundException('user not found');
    }
    let updatedUser = await this.userModel.findByIdAndUpdate(id, updatedDto, {
      new: true,
    });
    return {
      message: 'user update successfully!',
      user: updatedUser,
    };
  }
}
