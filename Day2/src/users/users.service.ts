import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './users.type';
import { CreateUserDto } from './dto/create-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from './user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {
  // private users: User[] = [];

  constructor(@InjectRepository(Users) private userRepository: Repository<Users>) { }

  async getAll() {
    return await this.userRepository.find();
  }

  async addUser(newUser: CreateUserDto) {
    const createdUser = this.userRepository.create(newUser);
    return await this.userRepository.save(createdUser);
  }

  // addUser(newUser: CreateUserDto): string {
  //   const user: User = { ...newUser, createdAt: new Date() }
  //   this.users.push(user);
  //   return 'User added !!'
  // }


  async getUser(id: number) {
    const user = await this.userRepository.findOneBy({ id });

    if (!user) {
      throw new NotFoundException();
    }

    return user;
  }

  // getUser(id: number, name: string): User | string {
  //   console.log({ name });
  //   const user = this.users[id - 1];
  //
  //   if (!user) {
  //     throw new NotFoundException('user not found');
  //   }
  //
  //   return user;
  // }
}
