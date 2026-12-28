import { useEffect, useState } from 'react';
import type { ChangeEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import {
  addTodosRequest,
  completedTodosRequest,
  updateTodosRequest,
  deleteTodosRequest,
  paginationTodosRequest,
} from '../../features/todos/todoSlice';
import { TodoForm } from './form-todo';
import type { Todo, TodoInput } from '../../types';

const TodoList = () => {
  const dispatch = useAppDispatch();

  const [searchParams, setSearchParams] = useSearchParams();

  const keyword = searchParams.get('keyword') || '';
  const page = Math.max(1, Number(searchParams.get('page')) || 1);
  const limit = Math.max(1, Number(searchParams.get('limit')) || 10);

  const [inputKeyword, setInputKeyword] = useState(
    searchParams.get('keyword') || ''
  );

  const { todos, error, loading } = useAppSelector((state) => state.todos);

  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  const [isModal, setIsModal] = useState(false);

  const handleNext = () => {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(page + 1));
    params.set('limit', String(limit));
    setSearchParams(params);
  };
  const handlePrevious = () => {
    if (page > 1) {
      const params = new URLSearchParams(searchParams);
      params.set('page', String(page - 1));
      params.set('limit', String(limit));
      setSearchParams(params);
    }
  };

  const handleLimitChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', '1');
    params.set('limit', e.target.value);
    setSearchParams(params);
  };

  useEffect(() => {
    dispatch(paginationTodosRequest({ keyword, page, limit }));
  }, [keyword, page, limit, dispatch]);

  useEffect(() => {
    const trimmedKeyword = inputKeyword.trim();
    const currentKeyword = keyword.trim();

    if (trimmedKeyword === currentKeyword) return undefined;

    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams);

      if (trimmedKeyword) {
        params.set('keyword', trimmedKeyword);
      } else {
        params.delete('keyword');
      }
      params.set('page', '1');
      params.set('limit', String(limit));

      setSearchParams(params);
    }, 300);

    return () => clearTimeout(timer);
  }, [inputKeyword, keyword, limit, searchParams, setSearchParams]);

  useEffect(() => {
    setInputKeyword(keyword);
  }, [keyword]);

  const handleCompletedTask = (id: number) => {
    dispatch(completedTodosRequest({ id }));
  };

  const handleEdit = (id: number, { title, completed }: TodoInput) => {
    if (todos)
      dispatch(
        updateTodosRequest({
          id,
          data: {
            title,
            completed,
          },
        })
      );
    setEditingTodo(null);
    setIsModal(false);
  };

  const handleCreateNewTask = ({ title, completed }: TodoInput) => {
    dispatch(
      addTodosRequest({
        title,
        completed,
      })
    );
    setEditingTodo(null);
    setIsModal(false);
  };

  const handleDeleteTask = (id: number) => {
    dispatch(deleteTodosRequest(id));
  };

  const handleCancel = () => {
    setIsModal(false);
    setEditingTodo(null);
  };

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-800 sm:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <header className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Todo Management
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Quản lý và theo dõi công việc của bạn
            </p>
          </div>

          <button
            onClick={() => {
              setIsModal(true);
            }}
            type="button"
            className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            + Thêm công việc
          </button>
        </header>

        {/* Statistics */}
        <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-600">
              ☷
            </div>
            <div>
              <p className="text-sm text-slate-500">Tổng công việc</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">--</p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-xl text-amber-600">
              ◷
            </div>
            <div>
              <p className="text-sm text-slate-500">Chưa hoàn thành</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">--</p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-xl text-emerald-600">
              ✓
            </div>
            <div>
              <p className="text-sm text-slate-500">Đã hoàn thành</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">--</p>
            </div>
          </div>
        </section>

        {/* Todo table */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* Panel header */}
          <div className="border-b border-slate-100 p-5 sm:p-6">
            <h2 className="text-lg font-bold text-slate-900">
              Danh sách công việc
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Quản lý, cập nhật và theo dõi tiến độ công việc
            </p>
          </div>

          {/* Search and filter */}
          <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg text-slate-400">
                ⌕
              </span>
              <input
                value={inputKeyword}
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                  setInputKeyword(e.target.value);
                }}
                type="text"
                placeholder="Tìm kiếm công việc..."
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white"
              >
                Tất cả
              </button>

              <button
                type="button"
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                Chưa hoàn thành
              </button>

              <button
                type="button"
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                Đã hoàn thành
              </button>

              <button
                type="button"
                title="Làm mới"
                className="rounded-lg border border-slate-200 px-3 py-2.5 text-slate-600 transition hover:bg-slate-50"
              >
                ↻
              </button>
            </div>
          </div>

          {isModal ? (
            <TodoForm
              editingTodo={editingTodo}
              onAdd={handleCreateNewTask}
              onUpdate={handleEdit}
              onCancel={handleCancel}
            ></TodoForm>
          ) : (
            <>
              {/* Table */}
              <div className="relative overflow-x-auto">
                {loading && (
                  <div
                    className="absolute inset-0 z-10 flex items-center justify-center bg-white/70"
                    role="status"
                    aria-live="polite"
                  >
                    <span className="rounded-lg bg-white px-4 py-3 text-sm font-medium text-slate-600 shadow-sm">
                      Đang tải dữ liệu...
                    </span>
                  </div>
                )}
                <table className="w-full min-w-[700px] text-left">
                  <thead className="bg-slate-50">
                    <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <th className="px-6 py-4">STT</th>
                      <th className="px-6 py-4">Tên công việc</th>
                      <th className="px-6 py-4">Trạng thái</th>
                      <th className="px-6 py-4 text-right">Thao tác</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {/* TODO: Map danh sách todos */}
                    {todos.length !== 0 ? (
                      todos.map((todo) => (
                        <tr
                          key={todo.id}
                          className="transition hover:bg-slate-50"
                        >
                          <td className="px-6 py-5 text-sm text-slate-500">
                            {todo.id}
                          </td>

                          <td className="px-6 py-5">
                            <p className="font-medium text-slate-800">
                              {todo.title}
                            </p>
                          </td>

                          <td className="px-6 py-5">
                            <span
                              className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-medium ${
                                todo.completed
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : 'bg-amber-50 text-amber-700'
                              }`}
                            >
                              {todo.completed
                                ? 'Hoàn thành'
                                : 'Chưa hoàn thành'}
                            </span>
                          </td>

                          <td className="px-6 py-5">
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() => {
                                  setEditingTodo(todo);
                                  setIsModal(true);
                                }}
                                type="button"
                                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-blue-600 hover:bg-blue-50"
                              >
                                Sửa
                              </button>

                              <button
                                onClick={() => {
                                  handleCompletedTask(todo.id);
                                }}
                                type="button"
                                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-emerald-600 hover:bg-emerald-50"
                              >
                                {todo.completed ? 'DONE' : '✓'}
                              </button>

                              <button
                                onClick={() => {
                                  handleDeleteTask(todo.id);
                                }}
                                type="button"
                                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                              >
                                Xóa
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan={4}
                          className="px-6 py-8 text-center text-slate-500"
                        >
                          Chưa có công việc nào.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {/* Pagination */}
          <footer className="flex flex-col gap-4 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-sm text-slate-500">
              Hiển thị danh sách công việc
            </p>

            {/* <div className="flex items-center gap-2">
              <button
                onClick={handlePrevious}
                type="button"
                disabled
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-400 disabled:cursor-not-allowed"
              >
                Trước
              </button>

              <button
                type="button"
                className="rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white"
              >
                {page}
              </button>

              <button
                onClick={handleNext}
                type="button"
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-50"
              >
                Sau
              </button>

              <div> {limit}</div>
            </div> */}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 px-4 py-4">
              {/* Chọn số dòng mỗi trang */}
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <label htmlFor="page-limit" className="whitespace-nowrap">
                  Hiển thị
                </label>

                <select
                  id="page-limit"
                  value={limit}
                  onChange={handleLimitChange}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                </select>

                <span className="whitespace-nowrap">dòng / trang</span>
              </div>

              {/* Điều hướng phân trang */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrevious}
                  type="button"
                  disabled={page <= 1}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Trước
                </button>

                <span className="min-w-10 rounded-lg bg-blue-600 px-3.5 py-2 text-center text-sm font-semibold text-white">
                  {page}
                </span>

                <button
                  onClick={handleNext}
                  type="button"
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-50"
                >
                  Sau
                </button>
              </div>
            </div>
          </footer>
        </section>

        <footer className="py-6 text-center text-xs text-slate-400">
          Todo Management · React + Redux Saga
        </footer>
      </div>
    </div>
  );
};

export default TodoList;
