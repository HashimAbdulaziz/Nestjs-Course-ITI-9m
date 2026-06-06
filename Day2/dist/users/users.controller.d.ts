import { UserService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
export declare class UsersController {
    private readonly userService;
    constructor(userService: UserService);
    getAll(): Promise<import("./user.entity").Users[]>;
    addUser(newUser: CreateUserDto): Promise<import("./user.entity").Users>;
    getuserById(id: number): Promise<import("./user.entity").Users>;
}
