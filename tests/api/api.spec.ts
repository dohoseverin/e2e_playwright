import { test, expect } from '@playwright/test';

test.describe('API Tests', () => {
  const baseURL = process.env.API_BASE_URL || 'http://localhost:3000/api';

  test('should get users list', async ({ request }) => {
    const response = await request.get(`${baseURL}/users`);

    expect(response.status()).toBe(200);

    const users = await response.json();
    expect(Array.isArray(users)).toBeTruthy();
    expect(users.length).toBeGreaterThan(0);
  });

  test('should create a new user', async ({ request }) => {
    const newUser = {
      name: 'Test User',
      email: 'testuser@example.com',
      password: 'testpassword123'
    };

    const response = await request.post(`${baseURL}/users`, {
      data: newUser
    });

    expect(response.status()).toBe(201);

    const createdUser = await response.json();
    expect(createdUser.name).toBe(newUser.name);
    expect(createdUser.email).toBe(newUser.email);
    expect(createdUser.id).toBeDefined();
  });

  test('should authenticate user', async ({ request }) => {
    const credentials = {
      email: process.env.TEST_USER_EMAIL || 'test@example.com',
      password: process.env.TEST_USER_PASSWORD || 'password123'
    };

    const response = await request.post(`${baseURL}/auth/login`, {
      data: credentials
    });

    expect(response.status()).toBe(200);

    const authResponse = await response.json();
    expect(authResponse.token).toBeDefined();
    expect(authResponse.user).toBeDefined();
  });

  test('should return 401 for invalid credentials', async ({ request }) => {
    const invalidCredentials = {
      email: 'invalid@example.com',
      password: 'wrongpassword'
    };

    const response = await request.post(`${baseURL}/auth/login`, {
      data: invalidCredentials
    });

    expect(response.status()).toBe(401);
  });
});