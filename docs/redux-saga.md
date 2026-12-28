# Redux Saga là gì?

Là một thư viện middleware trong Redux, sử dụng `Generator Function` để quản lý các tác vụ bất đồng bộ (Side Effects), chẳng hạn như gọi API, xử lý dữ liệu và điều phối các tác vụ.

## Effect

Là một JavaScript Object mô tả công việc mà Redux Saga cần thực hiện.

Ví dụ: gọi API, dispatch action hoặc chạy một Saga khác.

## Effect Creator

Là những Factory Function được cung cấp bởi Redux Saga, trả về một Effect để Saga middleware thực thi.

### Blocking và Non-blocking

- **Blocking:** Saga sẽ chờ tác vụ hiện tại hoàn thành trước khi tiếp tục chạy các câu lệnh tiếp theo.
- **Non-blocking:** Saga khởi chạy tác vụ mà không cần chờ tác vụ đó hoàn thành mới tiếp tục.

## Watcher và Worker

- **Watcher:** Theo dõi các action được dispatch và quyết định khi nào cần khởi chạy Worker.
- **Worker:** Thực hiện các công việc cụ thể như gọi API, xử lý dữ liệu và dispatch action.

## Effect Creator thường gặp

- `takeEvery`: Chạy Worker cho mỗi action phù hợp được dispatch.
- `takeLatest`: Chạy Worker cho action mới nhất; hủy Saga của tác vụ trước đó nếu nó vẫn đang chạy.
- `takeLeading`: Chạy Worker cho action đầu tiên và bỏ qua các action tiếp theo trong khi Worker vẫn đang chạy.
- `put`: Dispatch một action từ Saga.
- `take`: Chờ một action phù hợp được dispatch. ( Hoạt động theo watcher and worker )
- `call`: Gọi một function và chờ kết quả trước khi Saga tiếp tục.
- `fork`: Khởi chạy một tác vụ Saga không chặn luồng hiện tại.
- `throttle`: Giới hạn tần suất chạy Worker trong một khoảng thời gian.
- `debounce`: Chờ một khoảng thời gian không có action mới trước khi chạy Worker.
- `cancel`: Hủy một tác vụ Saga đang chạy.
- `select`: Lấy dữ liệu từ Redux Store.

## Ví dụ sử dụng

```javascript
import { call, put, takeLatest } from 'redux-saga/effects';
import axios from 'axios';

// Worker Saga
function* fetchUsersSaga() {
  try {
    const response = yield call(
      axios.get,
      'https://jsonplaceholder.typicode.com/users'
    );

    yield put({
      type: 'users/fetchUsersSuccess',
      payload: response.data,
    });
  } catch (error) {
    yield put({
      type: 'users/fetchUsersFailure',
      payload: error.message,
    });
  }
}

// Watcher Saga
function* watchFetchUsers() {
  yield takeLatest('users/fetchUsers', fetchUsersSaga);
}
```

### Luồng hoạt động

1. Component dispatch action `users/fetchUsers`.
2. Watcher nhận action thông qua `takeLatest`.
3. Worker `fetchUsersSaga` được khởi chạy.
4. `call` thực hiện request API và chờ kết quả.
5. `put` dispatch action thành công hoặc thất bại.
6. Reducer cập nhật state trong Redux Store.
7. Component nhận state mới và render lại giao diện.
