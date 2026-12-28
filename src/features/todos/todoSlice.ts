import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
  Todo,
  TodoInput,
  TodoPaginationParams,
  TodoUpdatePayload,
} from '../../types';

interface TodosState {
  todos: Todo[];
  loading: boolean;
  error: string | null;
}

const initialState: TodosState = {
  todos: [],
  loading: false,
  error: null,
};

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodosRequest: (state, _action: PayloadAction<TodoInput>) => {
      state.error = null;
    },
    addTodosSuccess: (state, action: PayloadAction<Todo>) => {
      state.todos.unshift(action.payload);
    },
    addTodosFailure: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },

    updateTodosRequest: (state, _action: PayloadAction<TodoUpdatePayload>) => {
      state.error = null;
    },
    updateTodosSuccess: (state, action: PayloadAction<Todo>) => {
      const updatedTodo = action.payload;
      state.todos = state.todos.map((todo) =>
        todo.id === updatedTodo.id ? { ...todo, ...updatedTodo } : todo
      );
    },
    updateTodosFailure: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },

    deleteTodosRequest: (state, _action: PayloadAction<number>) => {
      state.error = null;
    },
    deleteTodosSuccess: (state, action: PayloadAction<number>) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload);
    },
    deleteTodosFailure: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },

    completedTodosRequest: (state, _action: PayloadAction<{ id: number }>) => {
      state.error = null;
    },
    completedTodosSuccess: (state, action: PayloadAction<{ id: number }>) => {
      state.todos = state.todos.map((todo) =>
        todo.id === action.payload.id ? { ...todo, completed: true } : todo
      );
    },
    completedTodosFailure: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },

    paginationTodosRequest: (
      state,
      _action: PayloadAction<TodoPaginationParams>
    ) => {
      state.error = null;
      state.loading = true;
    },
    paginationTodosSuccess: (state, action: PayloadAction<Todo[]>) => {
      state.loading = false;
      state.todos = action.payload;
    },
    paginationTodosFailure: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {
  addTodosRequest,
  addTodosSuccess,
  addTodosFailure,
  updateTodosRequest,
  updateTodosSuccess,
  updateTodosFailure,
  deleteTodosRequest,
  deleteTodosSuccess,
  deleteTodosFailure,
  completedTodosRequest,
  completedTodosSuccess,
  completedTodosFailure,
  paginationTodosRequest,
  paginationTodosSuccess,
  paginationTodosFailure,
} = todosSlice.actions;

export default todosSlice.reducer;
