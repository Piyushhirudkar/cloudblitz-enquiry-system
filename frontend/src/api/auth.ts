import api from './axios';
import { User } from '../types';

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

export const loginApi = async (credentials: { email: string; password: string }): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>('/auth/login', credentials);
  return response.data;
};

export const registerApi = async (userData: { name: string; email: string; password: string; role?: string }): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>('/auth/register', userData);
  return response.data;
};

export const getMeApi = async (): Promise<{ user: User }> => {
  const response = await api.get<{ user: User }>('/auth/me');
  return response.data;
};
