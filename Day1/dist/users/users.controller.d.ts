import { UserService } from './users.service';
import { User } from './users.type';
export declare class UsersController {
    private readonly userService;
    constructor(userService: UserService);
    getAll(): User[];
    addUser(newUser: User): string;
    getuserById(id: number, name: string): User | string;
}
