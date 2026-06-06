import { Injectable, NotFoundException } from '@nestjs/common';
import { Todo } from './entities/todo.entity';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';
import { CreateTodoDto } from './dto/create-todo.dto';

@Injectable()
export class TodoService {
  constructor(
    @InjectRepository(Todo)
    private readonly todoRepository: Repository<Todo>,
  ) {}

  async createTodo(createTodoDto: CreateTodoDto): Promise<Todo> {
    const newTodo = this.todoRepository.create(createTodoDto);
    return await this.todoRepository.save(newTodo);
  }

  async getAllTodos(): Promise<Todo[]> {
    return await this.todoRepository.find();
  }

  async getTodoById(id: number): Promise<Todo> {
    const foundTodo = await this.todoRepository.findOne({ where: { id } });

    if (!foundTodo) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }

    return foundTodo;
  }

  async updateTodo(id: number, updatedTodo: Partial<Todo>) {
    const foundTodo = await this.getTodoById(id);

    if (!foundTodo) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }

    Object.assign(foundTodo, updatedTodo);

    return foundTodo;
  }

  async deleteTodo(id: number): Promise<void> {
    const isIdExist = await this.todoRepository.delete(id);

    if (isIdExist.affected === 0) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }
  }
}
