import { APIRequestContext } from '@playwright/test';

const BASE_URL = 'https://material.playwrightvn.com/api/todo-app/v1';

interface TodoData {
  id?: number;
  title?: string;
  description?: string;
  status?: string;
  priority?: string;
}

export class TodoAPI {
  readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  /** GET /todos.php — lấy toàn bộ danh sách todo */
  async getAllTodos() {
    return this.request.get(`${BASE_URL}/todos.php`);
  }

  /** GET /todo.php — lấy todo theo id */
  async getTodoById(id: number) {
    return this.request.get(`${BASE_URL}/todo.php`, {
      params: { id },
    });
  }

  /** POST /todo.php — tạo todo mới */
  async createTodo(data: TodoData) {
    return this.request.post(`${BASE_URL}/todo.php`, {
      data,
    });
  }

  /** PUT /todo.php — cập nhật toàn bộ todo */
  async updateTodo(data: TodoData) {
    return this.request.put(`${BASE_URL}/todo.php`, {
      data,
    });
  }

  /** PATCH /todo.php — cập nhật một phần todo */
  async patchTodo(data: TodoData) {
    return this.request.patch(`${BASE_URL}/todo.php`, {
      data,
    });
  }

  /** DELETE /todo.php — xoá todo */
  async deleteTodo(id: number) {
    return this.request.delete(`${BASE_URL}/todo.php`, {
      data: { id },
    });
  }
}
