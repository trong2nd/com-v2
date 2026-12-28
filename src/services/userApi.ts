import http from '../api/jsonPlaceholder';
import type { User, UserFormValues } from '../types';

export const getUsers = async (): Promise<User[]> => {
  const response = await http.get<User[]>('/users');

  return response.data;
};

export const getUserId = async (id: string | number): Promise<User> => {
  const response = await http.get<User>(`/users/${id}`);
  return response.data;
};

export const createUsers = async (data: UserFormValues): Promise<User> => {
  const response = await http.post<User>('/users', data);
  return response.data;
};

// PATCH
export const updateUsers = async (
  id: number,
  data: UserFormValues
): Promise<User> => {
  const response = await http.patch<User>(`/users/${id}`, data);
  return response.data;
};

export const deleteUsers = async (id: number): Promise<number> => {
  const response = await http.delete(`/users/${id}`);
  return response.status;
};
