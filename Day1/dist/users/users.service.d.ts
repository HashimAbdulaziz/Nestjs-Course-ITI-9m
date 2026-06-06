import { User } from './users.type';
export declare class UserService {
    private users;
    getAll(): User[];
    addUser(newUser: User): string;
    getUser(id: number, name: string): User | string;
}
