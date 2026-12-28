import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  createUsers,
  deleteUsers,
  getUsers,
  updateUsers,
  getUserId,
} from '../../services/userApi';
import { getErrorMessage } from '../../utils/errors';
import type { User, UserFormValues } from '../../types';

interface UsersState {
  users: User[];
  loading: boolean;
  error: string | null;
  selectedUser: User | null;
  detailLoading: boolean;
  detailError: string | null;
}

export const fetchUsers = createAsyncThunk<User[]>(
  'users/fetchUsers',
  async () => getUsers()
);

export const addUsers = createAsyncThunk<
  User,
  UserFormValues,
  { rejectValue: string }
>('users/addUsers', async (userData, { rejectWithValue }) => {
  try {
    return await createUsers(userData);
  } catch (error: unknown) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const editUsers = createAsyncThunk<
  { id: number; user: User },
  { id: number; userData: UserFormValues },
  { rejectValue: string }
>('users/editUsers', async ({ id, userData }, { rejectWithValue }) => {
  try {
    const user = await updateUsers(id, userData);
    return { id, user };
  } catch (error: unknown) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const removeUsers = createAsyncThunk<number, number>(
  'user/removeUsers',
  async (id, { rejectWithValue }) => {
    try {
      await deleteUsers(id);
      return id;
    } catch (error: unknown) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const fetchUserById = createAsyncThunk<
  User,
  string | number,
  { rejectValue: string }
>('users/fetchUserById', async (id, { rejectWithValue }) => {
  try {
    return await getUserId(id);
  } catch (error: unknown) {
    return rejectWithValue(
      getErrorMessage(error, 'Không thể lấy thông tin user')
    );
  }
});

const initialState: UsersState = {
  users: [],
  loading: false,
  error: null,
  selectedUser: null,
  detailLoading: false,
  detailError: null,
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.error = null;
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state) => {
        state.loading = false;
        state.error = 'Do not load user list';
      })
      .addCase(addUsers.fulfilled, (state, action) => {
        state.users.push(action.payload);
      })
      .addCase(addUsers.rejected, (state, action) => {
        state.error = action.payload ?? action.error.message ?? null;
      })
      .addCase(editUsers.fulfilled, (state, action) => {
        const { id, user } = action.payload;
        const index = state.users.findIndex((item) => item.id === id);

        if (index !== -1) {
          state.users[index] = {
            ...state.users[index],
            ...user,
          };
        }
      })
      .addCase(editUsers.rejected, (state, action) => {
        state.error = action.payload ?? action.error.message ?? null;
      })
      .addCase(removeUsers.fulfilled, (state, action) => {
        state.users = state.users.filter((user) => user.id !== action.payload);
      })
      .addCase(fetchUserById.pending, (state) => {
        state.detailLoading = true;
        state.detailError = null;
        state.selectedUser = null;
      })
      .addCase(fetchUserById.fulfilled, (state, action) => {
        state.detailLoading = false;
        state.selectedUser = action.payload;
      })
      .addCase(fetchUserById.rejected, (state, action) => {
        state.detailLoading = false;
        state.detailError =
          action.payload ??
          action.error.message ??
          'Không thể lấy thông tin user';
      });
  },
});

export default userSlice.reducer;
