import { Injectable, NotFoundException } from '@nestjs/common';
import { Todo } from './interfaces/todo.interface';

@Injectable()
export class TodoService {
  private todos: Todo[] = [];

  createTodo(newTodo: Todo) {
    const newId = this.todos.length > 0 ? Math.max(...this.todos.map((todo) => todo.id)) + 1 : 1;

    newTodo.id = newId;

    this.todos.push(newTodo);

    return newTodo;
  }

  getAllTodos(): Todo[] {
    return this.todos;
  }

  getTodoById(id: number): Todo {
    const foundTodo = this.todos.find((todo) => todo.id === id);

    if (!foundTodo) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }

    return foundTodo;
  }

  updateTodo(id: number, updatedTodo: Partial<Todo>) {
    const foundTodo = this.todos.find((todo) => todo.id === id);

    if (!foundTodo) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }

    Object.assign(foundTodo, updatedTodo);

    return foundTodo;
  }

  deleteTodo(id: number): Todo[] {
    this.todos = this.todos.filter((todo) => todo.id !== id);

    return this.todos;
  }
}
