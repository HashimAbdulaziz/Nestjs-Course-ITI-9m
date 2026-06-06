import { IsString, IsNotEmpty, IsEnum, IsOptional } from 'class-validator';
import { TodoStatus } from '../entities/todo.entity';

export class UpdateTodoDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty({ message: 'The task description cannot be empty!' })
  task?: string;

  @IsOptional()
  @IsEnum(TodoStatus, { message: 'Status must be todo, in-progress, or done' })
  status?: TodoStatus;
}
