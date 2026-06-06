import { IsString, IsNotEmpty, IsEnum, IsOptional } from 'class-validator';
import { TodoStatus } from '../entities/todo.entity';

export class CreateTodoDto {
  @IsString()
  @IsNotEmpty({ message: 'The task description cannot be empty!' })
  task!: string;

  @IsOptional()
  @IsEnum(TodoStatus, { message: 'Status must be todo or in-progress or done' })
  status?: TodoStatus;
}
