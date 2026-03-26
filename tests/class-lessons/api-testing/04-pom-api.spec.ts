import { test, expect } from '@playwright/test';
import { TodoAPI } from '../../../src/pom/todo.api';

test.describe('API testing with POM', () => {
  let todoAPI: TodoAPI;

  test.beforeEach(async ({ request }) => {
    todoAPI = new TodoAPI(request);
  });

  test('GET /todos.php — lấy toàn bộ danh sách todo', async () => {
    const response = await todoAPI.getAllTodos();

    expect(response.status()).toBe(200);
    const body = await response.json();

    expect(body.success).toBe(true);
    expect(body.todos).toBeInstanceOf(Array);
  });

  test('GET /todo.php — lấy todo theo id', async () => {
    const response = await todoAPI.getTodoById(1);

    expect(response.status()).toBe(200);
    const body = await response.json();

    expect(body.success).toBe(true);
    expect(body.todo).toBeDefined();
    expect(body.todo.id).toBe(1);
  });

  test('POST /todo.php — tạo todo mới', async () => {
    const response = await todoAPI.createTodo({
      title: 'Todo từ POM',
      description: 'Mô tả test',
      status: 'pending',
      priority: 'high',
    });

    expect(response.status()).toBe(201);
    const body = await response.json();

    expect(body.success).toBe(true);
    expect(body.todo).toBeDefined();
    expect(body.todo.title).toBe('Todo từ POM');
    expect(body.todo.priority).toBe('high');
  });

  test('PUT /todo.php — cập nhật toàn bộ todo', async () => {
    // Tạo todo trước
    const createRes = await todoAPI.createTodo({ title: 'Todo để PUT' });
    const created = await createRes.json();
    const todoId = created.todo.id;

    // PUT cập nhật toàn bộ
    const response = await todoAPI.updateTodo({
      id: todoId,
      title: 'Todo đã cập nhật PUT',
      description: 'Mô tả mới',
      status: 'completed',
      priority: 'low',
    });

    expect(response.status()).toBe(200);
    const body = await response.json();

    expect(body.success).toBe(true);
    expect(body.todo.title).toBe('Todo đã cập nhật PUT');
    expect(body.todo.status).toBe('completed');
    expect(body.todo.priority).toBe('low');
  });

  test('PATCH /todo.php — cập nhật một phần todo', async () => {
    // Tạo todo trước
    const createRes = await todoAPI.createTodo({
      title: 'Todo để PATCH',
      priority: 'low',
    });
    const created = await createRes.json();
    const todoId = created.todo.id;

    // PATCH chỉ cập nhật priority
    const response = await todoAPI.patchTodo({
      id: todoId,
      priority: 'high',
    });

    expect(response.status()).toBe(200);
    const body = await response.json();

    expect(body.success).toBe(true);
    expect(body.todo.id).toBe(todoId);
    expect(body.todo.priority).toBe('high');
    // title không thay đổi
    expect(body.todo.title).toBe('Todo để PATCH');
  });

  test('DELETE /todo.php — xoá todo', async () => {
    // Tạo todo trước
    const createRes = await todoAPI.createTodo({ title: 'Todo để xoá' });
    const created = await createRes.json();
    const todoId = created.todo.id;

    // DELETE
    const response = await todoAPI.deleteTodo(todoId);

    expect(response.status()).toBe(200);
    const body = await response.json();

    expect(body.success).toBe(true);
    expect(body.deleted).toBeDefined();

    // Verify todo đã bị xoá
    const getRes = await todoAPI.getTodoById(todoId);
    expect(getRes.status()).toBe(404);
  });
});
