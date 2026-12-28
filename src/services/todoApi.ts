import http from '../api/jsonPlaceholder';
import type { Todo, TodoInput } from '../types';

export const TodoApi = {
  create: async (data: TodoInput): Promise<Todo> => {
    const res = await http.post<Todo>('/todos', data);
    return res.data;
  },

  update: async (id: number, data: TodoInput): Promise<Todo> => {
    const res = await http.patch<Todo>(`/todos/${id}`, data);
    return res.data;
  },

  completed: async (id: number): Promise<number> => {
    const res = await http.patch(`/todos/${id}`, { completed: true });
    return res.status;
  },

  delete: async (id: number): Promise<number> => {
    const res = await http.delete(`/todos/${id}`);
    return res.status;
  },

  pagination: async (
    keyword: string,
    page: number,
    limit: number
  ): Promise<Todo[]> => {
    const params: { _page: number; _limit: number; q?: string } = {
      _page: page,
      _limit: limit,
    };

    const normalizedKeyword = keyword.trim();
    if (normalizedKeyword) {
      params.q = normalizedKeyword;
    }

    const res = await http.get<Todo[]>('/todos', { params });
    return res.data;
  },
};
