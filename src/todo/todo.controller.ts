import { Body, Controller, Post, Get, Param, ParseIntPipe, Patch, Delete } from '@nestjs/common';

import { TodoService } from './todo.service';
import { Todo } from './entities/todo.entity';

import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Controller('todo')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Post()
  create(@Body() newTodo: CreateTodoDto) {
    return this.todoService.createTodo(newTodo);
  }

  @Get()
  getAll() {
    return this.todoService.getAllTodos();
  }

  @Get(':id')
  getOne(@Param('id', ParseIntPipe) id: number) {
    return this.todoService.getTodoById(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updatedTodo: UpdateTodoDto) {
    return this.todoService.updateTodo(id, updatedTodo);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.todoService.deleteTodo(id);
  }
}
