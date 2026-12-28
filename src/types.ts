export interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

export type TodoInput = Pick<Todo, 'title' | 'completed'>;

export interface TodoUpdatePayload {
  id: number;
  data: TodoInput;
}

export interface TodoPaginationParams {
  keyword: string;
  page: number;
  limit: number;
}

export interface UserAddress {
  street?: string;
  suite?: string;
  city?: string;
}

export interface UserCompany {
  name?: string;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone?: string;
  website?: string;
  address?: UserAddress;
  company?: UserCompany;
}

export type UserFormValues = Pick<
  User,
  'name' | 'username' | 'email' | 'phone' | 'website'
>;

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthenticatedUser {
  id: number | null;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse extends Omit<AuthenticatedUser, 'id'> {
  id: number;
}
