import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { UserService } from './users.service';
import { User } from './users.type';

@Controller('users')
export class UsersController {
  constructor(private readonly userService: UserService) { }

  @Get()
  getAll(): User[] {
    return this.userService.getAll();
  }

  @Post()
  addUser(@Body() newUser: User): string {
    return this.userService.addUser(newUser);
  }

  @Get(':id')
  getuserById(@Param('id') id: number, @Query('name') name: string): User | string {
    return this.userService.getUser(+id, name);
  }
}
