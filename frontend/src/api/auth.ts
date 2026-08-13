import api from './client';
import type { Role, User } from '../types';

export interface AuthResponse extends User {
  accessToken: string;
}

export const authApi = {
  async login(email: string, password: string): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>('/auth/login', { email, password });
    return data;
  },

  async register(name: string, email: string, password: string, role: Role): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>('/auth/register', { name, email, password, role });
    return data;
  },
};
