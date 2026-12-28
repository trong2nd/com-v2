import { call, put, takeLatest } from 'redux-saga/effects';
import type { SagaIterator } from 'redux-saga';
import {
  addTodosRequest,
  addTodosSuccess,
  addTodosFailure,
  updateTodosRequest,
  updateTodosSuccess,
  updateTodosFailure,
  deleteTodosRequest,
  deleteTodosSuccess,
  deleteTodosFailure,
  completedTodosSuccess,
  completedTodosFailure,
  completedTodosRequest,
  paginationTodosSuccess,
  paginationTodosFailure,
  paginationTodosRequest,
} from './todoSlice';
import { TodoApi } from '../../services/todoApi';
import { getErrorMessage } from '../../utils/errors';
import type {
  Todo,
  TodoPaginationParams,
  TodoUpdatePayload,
} from '../../types';

function* addTodoSaga(
  action: ReturnType<typeof addTodosRequest>
): SagaIterator {
  try {
    const todo: Todo = yield call(TodoApi.create, action.payload);
    yield put(addTodosSuccess(todo));
  } catch (error: unknown) {
    yield put(addTodosFailure(getErrorMessage(error)));
  }
}

function* updateTodoSaga(
  action: ReturnType<typeof updateTodosRequest>
): SagaIterator {
  try {
    const { id, data }: TodoUpdatePayload = action.payload;
    const todo: Todo = yield call(TodoApi.update, id, data);
    yield put(updateTodosSuccess(todo));
  } catch (error: unknown) {
    yield put(updateTodosFailure(getErrorMessage(error)));
  }
}

function* deleteTodoSaga(
  action: ReturnType<typeof deleteTodosRequest>
): SagaIterator {
  try {
    yield call(TodoApi.delete, action.payload);
    yield put(deleteTodosSuccess(action.payload));
  } catch (error: unknown) {
    yield put(deleteTodosFailure(getErrorMessage(error)));
  }
}

function* completedTodoSaga(
  action: ReturnType<typeof completedTodosRequest>
): SagaIterator {
  try {
    const { id } = action.payload;
    yield call(TodoApi.completed, id);
    yield put(completedTodosSuccess({ id }));
  } catch (error: unknown) {
    yield put(completedTodosFailure(getErrorMessage(error)));
  }
}

function* paginationTodoSaga(
  action: ReturnType<typeof paginationTodosRequest>
): SagaIterator {
  const { keyword = '', page, limit }: TodoPaginationParams = action.payload;
  try {
    const todos: Todo[] = yield call(
      TodoApi.pagination,
      keyword.trim(),
      page,
      limit
    );
    yield put(paginationTodosSuccess(todos));
  } catch (error: unknown) {
    yield put(paginationTodosFailure(getErrorMessage(error)));
  }
}

export default function* todosSaga(): SagaIterator {
  yield takeLatest(addTodosRequest.type, addTodoSaga);
  yield takeLatest(updateTodosRequest.type, updateTodoSaga);
  yield takeLatest(deleteTodosRequest.type, deleteTodoSaga);
  yield takeLatest(completedTodosRequest.type, completedTodoSaga);
  yield takeLatest(paginationTodosRequest.type, paginationTodoSaga);
}
