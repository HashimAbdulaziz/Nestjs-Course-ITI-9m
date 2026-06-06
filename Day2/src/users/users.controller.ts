import { Body, Controller, Get, Param, ParseIntPipe, Post, Query, UsePipes } from '@nestjs/common';
import { UserService } from './users.service';
import { User } from './users.type';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly userService: UserService) { }

  @Get()
  async getAll() {
    return await this.userService.getAll();
  }

  @Post()
  addUser(@Body() newUser: CreateUserDto) {
    return this.userService.addUser(newUser);
  }

  @Get(':id')
  getuserById(@Param('id', ParseIntPipe) id: number) {
    return this.userService.getUser(id);
  }
}
