import { Body, Controller, Post, Get, Param, ParseIntPipe, Patch, Delete } from '@nestjs/common';

import { TodoService } from './todo.service';
import { Todo } from './interfaces/todo.interface';

@Controller('todo')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Post()
  create(@Body() newTodo: Todo) {
    return this.todoService.createTodo(newTodo);
  }

  @Get()
  getAll(): Todo[] {
    return this.todoService.getAllTodos();
  }

  @Get(':id')
  getOne(@Param('id', ParseIntPipe) id: number): Todo {
    return this.todoService.getTodoById(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updatedTodo: Partial<Todo>) {
    return this.todoService.updateTodo(id, updatedTodo);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number): Todo[] {
    return this.todoService.deleteTodo(id);
  }
}
