import { test, expect } from '@playwright/test';

const BASE_URL = 'https://material.playwrightvn.com/api/user-management/v1';

let token: string;
let adminEmail: string;

test.describe("Authenticated API testing", () => {
  test.beforeAll(async ({ request }) => {
    // Reset database để có dữ liệu mẫu
    const resetRes = await request.post(`${BASE_URL}/reset.php`);
    const resetBody = await resetRes.json();
    // Lấy email admin từ dữ liệu mẫu
    const adminAccount = resetBody.reset.sample_data.accounts.find(
      (a: { role: string }) => a.role === 'admin'
    );
    adminEmail = adminAccount.email;

    // Login để lấy token
    const loginRes = await request.post(`${BASE_URL}/login.php`, {
      data: {
        email: adminEmail,
        password: 'password',
      },
    });
    expect(loginRes.status()).toBe(200);
    const loginBody = await loginRes.json();
    token = loginBody.data.token;
  });

  function authHeaders() {
    return { Authorization: `Bearer ${token}` };
  }

  // ---- GET ----
  test('GET /users.php — lấy danh sách users', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/users.php`, {
      headers: authHeaders(),
    });

    expect(response.status()).toBe(200);
    const body = await response.json();

    expect(body.success).toBe(true);
    expect(body.users).toBeInstanceOf(Array);
    expect(body.users.length).toBeGreaterThan(0);
  });

  test('GET /users.php — không có token trả về 401', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/users.php`);

    expect(response.status()).toBe(401);
  });

  test('GET /profile.php — lấy profile của user đang đăng nhập', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/profile.php`, {
      headers: authHeaders(),
    });

    expect(response.status()).toBe(200);
    const body = await response.json();

    expect(body.success).toBe(true);
    expect(body.profile).toBeDefined();
    expect(body.profile.email).toBe(adminEmail);
  });

  // ---- POST ----
  test('POST /users.php — tạo user mới', async ({ request }) => {
    const response = await request.post(`${BASE_URL}/users.php`, {
      headers: authHeaders(),
      data: {
        name: 'User từ Playwright',
        email: `playwright_${Date.now()}@test.com`,
        password: 'password123',
        role: 'user',
      },
    });

    expect(response.status()).toBe(201);
    const body = await response.json();

    expect(body.success).toBe(true);
    expect(body.user).toBeDefined();
    expect(body.user.name).toBe('User từ Playwright');
    expect(body.user.role).toBe('user');
  });

  // ---- PUT ----
  test('PUT /users.php — cập nhật toàn bộ user (admin)', async ({ request }) => {
    // Tạo user trước
    const createRes = await request.post(`${BASE_URL}/users.php`, {
      headers: authHeaders(),
      data: {
        name: 'User để PUT',
        email: `put_${Date.now()}@test.com`,
        password: 'password123',
      },
    });
    const created = await createRes.json();
    const userId = created.user.id;

    // PUT cập nhật
    const response = await request.put(`${BASE_URL}/users.php`, {
      headers: authHeaders(),
      data: {
        id: userId,
        name: 'User đã cập nhật PUT',
        email: `put_updated_${Date.now()}@test.com`,
        hobbies: 'testing',
      },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();

    expect(body.success).toBe(true);
    expect(body.user.name).toBe('User đã cập nhật PUT');
    expect(body.user.hobbies).toBe('testing');
  });

  test('PUT /profile.php — cập nhật profile của mình', async ({ request }) => {
    const response = await request.put(`${BASE_URL}/profile.php`, {
      headers: authHeaders(),
      data: {
        name: 'Admin Updated',
        hobbies: 'playwright testing',
      },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();

    expect(body.success).toBe(true);
    expect(body.profile.name).toBe('Admin Updated');
    expect(body.profile.hobbies).toBe('playwright testing');
  });

  // ---- PATCH (không có trong API này, dùng PUT thay thế) ----

  // ---- DELETE ----
  test('DELETE /users.php — xoá user', async ({ request }) => {
    // Tạo user trước
    const createRes = await request.post(`${BASE_URL}/users.php`, {
      headers: authHeaders(),
      data: {
        name: 'User để xoá',
        email: `delete_${Date.now()}@test.com`,
        password: 'password123',
      },
    });
    const created = await createRes.json();
    const userId = created.user.id;

    // DELETE
    const response = await request.delete(`${BASE_URL}/users.php`, {
      headers: authHeaders(),
      data: { id: userId },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();

    expect(body.success).toBe(true);
    expect(body.deleted).toBeDefined();
    expect(body.deleted.id).toBe(userId + "");
  });
});
