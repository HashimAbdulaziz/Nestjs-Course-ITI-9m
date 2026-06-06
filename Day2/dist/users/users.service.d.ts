import { CreateUserDto } from './dto/create-user.dto';
import { Users } from './user.entity';
import { Repository } from 'typeorm';
export declare class UserService {
    private userRepository;
    constructor(userRepository: Repository<Users>);
    getAll(): Promise<Users[]>;
    addUser(newUser: CreateUserDto): Promise<Users>;
    getUser(id: number): Promise<Users>;
}
