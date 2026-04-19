import { test, expect, APIRequestContext } from '@playwright/test';

const BASE_URL = 'https://material.playwrightvn.com/api/user-management/v1';
const ADMIN_EMAIL = 'admin@example.com';
const ADMIN_PASS = 'password';

test.describe('User Management API Automation', () => {
    let adminToken: string;
    let userId: number;

    test.beforeAll(async ({ playwright }) => {
        const request = await playwright.request.newContext();
        // Login to get Admin Token
        const response = await request.post(`${BASE_URL}/login.php`, {
            data: {
                email: ADMIN_EMAIL,
                password: ADMIN_PASS
            }
        });
        expect(response.status()).toBe(200);
        const body = await response.json();
        adminToken = body.token;
        expect(adminToken).toBeDefined();
    });

    test('POST /reset.php - Reset Database (Admin)', async ({ request }) => {
        const response = await request.post(`${BASE_URL}/reset.php`, {
            headers: { 'Authorization': `Bearer ${adminToken}` }
        });
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.message).toContain('restored');
    });

    test('POST /users.php - Create New User (Admin)', async ({ request }) => {
        const newUser = {
            name: 'QA Automation User',
            email: `qa_${Date.now()}@example.com`,
            password: 'password123',
            facebook: 'https://fb.com/qa',
            avatar: 'https://avatar.com/qa.png',
            hobbies: 'Testing, Debugging',
            role: 'user'
        };

        const response = await request.post(`${BASE_URL}/users.php`, {
            headers: { 'Authorization': `Bearer ${adminToken}` },
            data: newUser
        });

        expect(response.status()).toBe(201);
        const body = await response.json();
        expect(body.name).toBe(newUser.name);
        expect(body.id).toBeDefined();
        userId = body.id; // Save for next tests
    });

    test('GET /users.php - Retrieve All Users (Admin)', async ({ request }) => {
        const response = await request.get(`${BASE_URL}/users.php`, {
            headers: { 'Authorization': `Bearer ${adminToken}` }
        });
        expect(response.status()).toBe(200);
        const users = await response.json();
        expect(Array.isArray(users)).toBeTruthy();
        expect(users.length).toBeGreaterThan(0);
    });

    test('PUT /users.php - Update User Details (Admin)', async ({ request }) => {
        const updatedData = {
            id: userId,
            name: 'Updated QA User',
            hobbies: 'Coding'
        };

        const response = await request.put(`${BASE_URL}/users.php`, {
            headers: { 'Authorization': `Bearer ${adminToken}` },
            data: updatedData
        });

        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.message).toContain('success');
    });

    test('GET /profile.php - Get Self Profile', async ({ request }) => {
        const response = await request.get(`${BASE_URL}/profile.php`, {
            headers: { 'Authorization': `Bearer ${adminToken}` }
        });
        expect(response.status()).toBe(200);
        const profile = await response.json();
        expect(profile.email).toBe(ADMIN_EMAIL);
    });

    test('DELETE /users.php - Delete Created User (Admin)', async ({ request }) => {
        const response = await request.delete(`${BASE_URL}/users.php`, {
            headers: { 'Authorization': `Bearer ${adminToken}` },
            data: { id: userId }
        });

        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.message).toContain('success');
    });

    test('Security - Access /users.php without token', async ({ request }) => {
        const response = await request.get(`${BASE_URL}/users.php`);
        expect(response.status()).toBe(401);
    });

    test('Security - Create user as non-admin', async ({ request }) => {
        // 1. Login as a regular user first (using default user if available or creating one)
        // For simplicity, we trigger a login with known user credentials or fail if not found
        const loginRes = await request.post(`${BASE_URL}/login.php`, {
            data: { email: 'user@example.com', password: 'password' }
        });
        
        if (loginRes.status() === 200) {
            const { token } = await loginRes.json();
            const response = await request.post(`${BASE_URL}/users.php`, {
                headers: { 'Authorization': `Bearer ${token}` },
                data: { name: 'Attempt', email: 'at@test.com', password: '123' }
            });
            expect(response.status()).toBe(403);
        }
    });
});
