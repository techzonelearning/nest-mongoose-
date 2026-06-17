import { Body, Controller, Delete, Get, Param, Put, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { RegisterDto } from '../auth/dto/register.dto';
import { AuthGuard } from '../auth/guard/auth.guard';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}
  @Get('profile/:id')
  findById(@Param('id') id: string) {
    return this.userService.findById(id);
  }

  @Get('all')
  @UseGuards(AuthGuard)
  allUser() {
    return this.userService.allUsers();
  }

  @Delete('delete/:id')
  deleteUser(@Param('id') id: string) {
    return this.userService.deleteUser(id);
  }

  @Put('update/:id')
  updatedUser(@Param('id') id: string, @Body() updateDto: RegisterDto) {
    return this.userService.updateUser(id, updateDto);
  }
}
