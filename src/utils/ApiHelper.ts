import { APIRequestContext } from '@playwright/test';

export class ApiHelper {
  private baseURL: string;
  private request: APIRequestContext;

  constructor(request: APIRequestContext, baseURL?: string) {
    this.request = request;
    this.baseURL = baseURL || process.env.API_BASE_URL || 'http://localhost:3000/api';
  }

  async get(endpoint: string, headers?: Record<string, string>) {
    return await this.request.get(`${this.baseURL}${endpoint}`, { headers });
  }

  async post(endpoint: string, data?: any, headers?: Record<string, string>) {
    return await this.request.post(`${this.baseURL}${endpoint}`, {
      data,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      }
    });
  }

  async put(endpoint: string, data?: any, headers?: Record<string, string>) {
    return await this.request.put(`${this.baseURL}${endpoint}`, {
      data,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      }
    });
  }

  async delete(endpoint: string, headers?: Record<string, string>) {
    return await this.request.delete(`${this.baseURL}${endpoint}`, { headers });
  }

  async patch(endpoint: string, data?: any, headers?: Record<string, string>) {
    return await this.request.patch(`${this.baseURL}${endpoint}`, {
      data,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      }
    });
  }

  async authenticateUser(email: string, password: string): Promise<string> {
    const response = await this.post('/auth/login', { email, password });
    const authData = await response.json();
    return authData.token;
  }

  async createAuthHeaders(token: string): Promise<Record<string, string>> {
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  }

  async createTestUser(userData: any): Promise<any> {
    const response = await this.post('/users', userData);
    return await response.json();
  }

  async deleteTestUser(userId: number, token: string): Promise<void> {
    const headers = await this.createAuthHeaders(token);
    await this.delete(`/users/${userId}`, headers);
  }
}