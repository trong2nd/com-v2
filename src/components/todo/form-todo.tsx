import { useEffect, useState, type FormEvent } from 'react';
import type { Todo, TodoInput } from '../../types';

interface TodoFormProps {
  editingTodo: Todo | null;
  onAdd: (todo: TodoInput) => void;
  onUpdate: (id: number, todo: TodoInput) => void;
  onCancel: () => void;
}

export const TodoForm = ({
  editingTodo,
  onAdd,
  onUpdate,
  onCancel,
}: TodoFormProps) => {
  const [title, setTitle] = useState('');
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title);
      setCompleted(editingTodo.completed);
    } else {
      setTitle('');
      setCompleted(false);
    }
  }, [editingTodo]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title.trim()) return;

    if (editingTodo) {
      onUpdate(editingTodo.id, {
        title: title.trim(),
        completed,
      });
    } else {
      onAdd({
        title: title.trim(),
        completed,
      });
    }

    setTitle('');
    setCompleted(false);
  };

  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      {/* Header */}
      <div className="mb-6 flex items-start gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
            editingTodo
              ? 'bg-amber-100 text-amber-600'
              : 'bg-blue-100 text-blue-600'
          }`}
        >
          {editingTodo ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m16.862 4.487 1.687-1.688a2.12 2.12 0 1 1 3 3l-9.5 9.5a4 4 0 0 1-1.7 1.02l-3.1.9.9-3.1a4 4 0 0 1 1.02-1.7l7.693-7.932ZM19 7l-3-3M5 20h14"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 5v14m-7-7h14"
              />
            </svg>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-bold tracking-tight text-slate-800">
            {editingTodo ? 'Chỉnh sửa công việc' : 'Tạo công việc mới'}
          </h2>
          <p className="mt-1 text-sm leading-6 text-slate-500">
            {editingTodo
              ? 'Cập nhật thông tin công việc của bạn.'
              : 'Thêm một công việc mới vào danh sách cần làm.'}
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="todo-title"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Tên công việc
            <span className="ml-1 text-red-500">*</span>
          </label>

          <input
            id="todo-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ví dụ: Học React và Redux Saga..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            autoComplete="off"
          />

          {!title.trim() && (
            <p className="mt-2 text-xs text-slate-400">
              Hãy nhập tên công việc để tiếp tục.
            </p>
          )}
        </div>

        {/* Status */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <label className="flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={completed}
              onChange={(e) => setCompleted(e.target.checked)}
              className="h-5 w-5 cursor-pointer rounded border-slate-300 accent-blue-600 focus:ring-2 focus:ring-blue-200"
            />

            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-slate-700">
                Đánh dấu hoàn thành
              </span>
              <span className="mt-1 block text-xs text-slate-500">
                {completed
                  ? 'Công việc này đã hoàn thành.'
                  : 'Công việc vẫn đang chờ thực hiện.'}
              </span>
            </span>

            <span
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                completed
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-amber-100 text-amber-700'
              }`}
            >
              {completed ? 'Hoàn thành' : 'Đang làm'}
            </span>
          </label>
        </div>

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
          {
            <button
              type="button"
              onClick={onCancel}
              className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-100"
            >
              Hủy bỏ
            </button>
          }

          <button
            type="submit"
            disabled={!title.trim()}
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-sm transition focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-50 ${
              editingTodo
                ? 'bg-amber-500 hover:bg-amber-600 focus:ring-amber-100'
                : 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-100'
            }`}
          >
            {editingTodo ? (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m5 12 4 4L19 6"
                  />
                </svg>
                Lưu thay đổi
              </>
            ) : (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 5v14m-7-7h14"
                  />
                </svg>
                Thêm công việc
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
