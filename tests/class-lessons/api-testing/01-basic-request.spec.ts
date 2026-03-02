import { test, expect } from '@playwright/test';

const BASE_URL = 'https://material.playwrightvn.com/api/todo-app/v1';

test.describe("API testing", () => {
  // test.beforeAll(async ({ request }) => {
  //   await request.post(`${BASE_URL}/reset.php`);
  // });

  test('GET /todos.php — lấy toàn bộ danh sách todo', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/todos.php`);

    expect(response.status()).toBe(200);
    const body = await response.json();

    expect(body.success).toBe(true);
    expect(body.todos).toBeInstanceOf(Array);
  });

  test('GET /todo.php — lấy todo theo id', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/todo.php`, {
      params: { id: 1 },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();

    expect(body.success).toBe(true);
    expect(body.todo).toBeDefined();
    expect(body.todo.id).toBe(1);
  });

  test('POST /todo.php — tạo todo mới', async ({ request }) => {
    const response = await request.post(`${BASE_URL}/todo.php`, {
      data: {
        title: 'Todo từ Playwright',
        description: 'Mô tả test',
        status: 'pending',
        priority: 'high',
      },
    });

    expect(response.status()).toBe(201);
    const body = await response.json();

    expect(body.success).toBe(true);
    expect(body.todo).toBeDefined();
    expect(body.todo.title).toBe('Todo từ Playwright');
    expect(body.todo.priority).toBe('high');
  });

  test('PUT /todo.php — cập nhật toàn bộ todo', async ({ request }) => {
    // Tạo todo trước
    const createRes = await request.post(`${BASE_URL}/todo.php`, {
      data: { title: 'Todo để PUT' },
    });
    const created = await createRes.json();
    const todoId = created.todo.id;

    // PUT cập nhật toàn bộ
    const response = await request.put(`${BASE_URL}/todo.php`, {
      data: {
        id: todoId,
        title: 'Todo đã cập nhật PUT',
        description: 'Mô tả mới',
        status: 'completed',
        priority: 'low',
      },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();

    expect(body.success).toBe(true);
    expect(body.todo.title).toBe('Todo đã cập nhật PUT');
    expect(body.todo.status).toBe('completed');
    expect(body.todo.priority).toBe('low');
  });

  test('PATCH /todo.php — cập nhật một phần todo', async ({ request }) => {
    // Tạo todo trước
    const createRes = await request.post(`${BASE_URL}/todo.php`, {
      data: { title: 'Todo để PATCH', priority: 'low' },
    });
    const created = await createRes.json();
    const todoId = created.todo.id;

    // PATCH chỉ cập nhật priority
    const response = await request.patch(`${BASE_URL}/todo.php`, {
      data: {
        id: todoId,
        priority: 'high',
      },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();

    expect(body.success).toBe(true);
    expect(body.todo.id).toBe(todoId);
    expect(body.todo.priority).toBe('high');
    // title không thay đổi
    expect(body.todo.title).toBe('Todo để PATCH');
  });

  test('DELETE /todo.php — xoá todo', async ({ request }) => {
    // Tạo todo trước
    const createRes = await request.post(`${BASE_URL}/todo.php`, {
      data: { title: 'Todo để xoá' },
    });
    const created = await createRes.json();
    const todoId = created.todo.id;

    // DELETE
    const response = await request.delete(`${BASE_URL}/todo.php`, {
      data: { id: todoId },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();

    expect(body.success).toBe(true);
    expect(body.deleted).toBeDefined();

    // Verify todo đã bị xoá
    const getRes = await request.get(`${BASE_URL}/todo.php`, {
      params: { id: todoId },
    });
    expect(getRes.status()).toBe(404);
  });
});
