import dummyJsonApi from '../api/dummyJson';
import type { AuthResponse, LoginCredentials } from '../types';

export const authApi = {
  login: async (data: LoginCredentials): Promise<AuthResponse> => {
    const res = await dummyJsonApi.post<AuthResponse>('auth/login', data);
    return res.data;
  },
};
