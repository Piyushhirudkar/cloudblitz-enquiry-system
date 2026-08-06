import api from './axios';
import { User } from '../types';

export const fetchUsersApi = async (): Promise<{ users: User[] }> => {
  const response = await api.get<{ users: User[] }>('/users');
  return response.data;
};

export const createUserApi = async (userData: {
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'staff';
}): Promise<{ user: User; message: string }> => {
  const response = await api.post<{ user: User; message: string }>('/users', userData);
  return response.data;
};

export const updateUserApi = async (
  id: string,
  userData: Partial<{
    name: string;
    email: string;
    password: string;
    role: 'admin' | 'staff';
  }>
): Promise<{ user: User; message: string }> => {
  const response = await api.put<{ user: User; message: string }>(`/users/${id}`, userData);
  return response.data;
};

export const deleteUserApi = async (id: string): Promise<{ message: string }> => {
  const response = await api.delete<{ message: string }>(`/users/${id}`);
  return response.data;
};
