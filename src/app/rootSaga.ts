import { all, fork } from 'redux-saga/effects';
import todosSaga from '../features/todos/todoSaga';

export default function* rootSaga() {
  yield all([fork(todosSaga)]);
}
