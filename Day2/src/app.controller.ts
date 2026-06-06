import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { UserService } from './users/users.service';
import { User } from './users/users.type';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService, private readonly userService: UserService) { }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  // @Get('aaa')
  // getAllUsers(): User[] {
  //   return this.userService.getAll()
  // }
}
