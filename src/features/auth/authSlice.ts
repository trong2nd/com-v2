import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { authApi } from '../../services/authApi';
import { getErrorMessage } from '../../utils/errors';
import type {
  AuthenticatedUser,
  AuthResponse,
  LoginCredentials,
} from '../../types';

interface AuthState {
  user: AuthenticatedUser;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export const loginUsers = createAsyncThunk<
  AuthResponse,
  LoginCredentials,
  { rejectValue: string }
>('loginUsers', async (loginData, { rejectWithValue }) => {
  try {
    const res = await authApi.login(loginData);
    return res;
  } catch (error: unknown) {
    return rejectWithValue(getErrorMessage(error));
  }
});

const initialState: AuthState = {
  user: {
    id: null,
    username: '',
    email: '',
    firstName: '',
    lastName: '',
    gender: '',
    image: '',
    accessToken: '',
    refreshToken: '',
  },
  isAuthenticated: false, // Thêm cờ này để dễ dàng dùng lệnh if/else ẩn hiện UI
  isLoading: false, // Dùng để hiện loading spinner lúc đang gọi API
  error: null, // Dùng để hiện câu thông báo lỗi nếu đăng nhập sai
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {},
});

export default authSlice.reducer;
