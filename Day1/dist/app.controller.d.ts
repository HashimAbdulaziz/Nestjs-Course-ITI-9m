import { AppService } from './app.service';
import { UserService } from './users/users.service';
import { User } from './users/users.type';
export declare class AppController {
    private readonly appService;
    private readonly userService;
    constructor(appService: AppService, userService: UserService);
    getHello(): string;
    getAllUsers(): User[];
}
