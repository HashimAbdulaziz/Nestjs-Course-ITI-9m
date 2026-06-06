import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './users.type';

@Injectable()
export class UserService {
  private users: User[] = [];

  getAll(): User[] {
    return this.users;
  }

  addUser(newUser: User): string {
    this.users.push(newUser);
    return 'User added !!'
  }

  getUser(id: number, name: string): User | string {
    console.log({ name });
    const user = this.users[id - 1];

    if (!user) {
      throw new NotFoundException('user not found');
    }

    return user;
  }
}
