import { useEffect, useState, type ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import type { User } from '../../types';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchUsers, removeUsers } from '../../features/users/usersSlice';

import {
  useUsers,
  useAddUser,
  useUpdateUser,
  useDeleteUser,
} from '../../hooks/useUsers';

interface UserListProps {
  onEdit?: (user: User) => void;
}

export const UserListV2 = ({ onEdit }: UserListProps) => {
  const {
    data: users = [],
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useUsers();

  const addMutation = useAddUser();
  const updateMutation = useUpdateUser();
  const deleteMutation = useDeleteUser();

  const [search, setSearch] = useState('');

  // CREATE
  const handleAdd = () => {
    addMutation.mutate({
      name: 'New User',
      username: 'newuser',
      email: 'newuser@gmail.com',
    });
  };

  // UPDATE
  const handleUpdate = (user: User) => {
    updateMutation.mutate({
      id: user.id,
      data: {
        name: 'Updated Name',
        username: user.username,
        email: user.email,
      },
    });
  };

  // DELETE
  const handleDelete = (id: number) => {
    const confirmed = window.confirm('Bạn có chắc muốn xóa user này?');

    if (confirmed) {
      deleteMutation.mutate(id);
    }
  };

  // SEARCH
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  if (isLoading) {
    return <p>Đang tải dữ liệu...</p>;
  }

  if (isError) {
    return (
      <div>
        <p>{error.message}</p>
        <button onClick={() => refetch()}>Thử lại</button>
      </div>
    );
  }

  return (
    <div>
      <h2 className="m-5 text-xl">User List - TanStack Query</h2>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Tìm kiếm user..."
      />

      <button onClick={() => refetch()}>Refetch</button>

      <button onClick={handleAdd} disabled={addMutation.isPending}>
        {addMutation.isPending ? 'Adding...' : 'Add User'}
      </button>

      {isFetching && <p>Đang đồng bộ dữ liệu...</p>}

      {addMutation.isError && <p>{addMutation.error.message}</p>}

      {updateMutation.isError && <p>{updateMutation.error.message}</p>}

      {deleteMutation.isError && <p>{deleteMutation.error.message}</p>}

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredUsers.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>

              <td>
                <button onClick={() => onEdit?.(user)}>Edit</button>

                <button
                  onClick={() => handleUpdate(user)}
                  disabled={updateMutation.isPending}
                >
                  Update
                </button>

                <button
                  onClick={() => handleDelete(user.id)}
                  disabled={deleteMutation.isPending}
                >
                  Delete
                </button>

                <Link to={`/users/${user.id}`}>View</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export const UserList = ({ onEdit }: UserListProps) => {
  const dispatch = useAppDispatch();
  const { users, loading, error } = useAppSelector((state) => state.users);
  const [search, setSearch] = useState('');

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const query = search.trim().toLowerCase();
  const filteredUsers = users.filter((user) =>
    [user.name, user.email, user.username].some((value) =>
      value.toLowerCase().includes(query)
    )
  );

  const handleDelete = async (id: number) => {
    if (!window.confirm('Bạn có chắc muốn xóa người dùng này?')) {
      return;
    }

    try {
      await dispatch(removeUsers(id)).unwrap();
    } catch {
      window.alert('Xóa người dùng thất bại');
    }
  };

  if (loading) {
    return <p>Đang tải dữ liệu...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  return (
    <div>
      <div className="m-5">
        <button
          type="button"
          onClick={() => dispatch(fetchUsers())}
          className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
        >
          Show Users
        </button>
        <input
          className="m-5 w-full max-w-md rounded-lg border border-gray-300 px-4 py-3"
          type="search"
          value={search}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            setSearch(event.target.value)
          }
          placeholder="Nhập thông tin bạn cần tìm"
        />
      </div>

      {filteredUsers.length === 0 ? (
        <p>Không có user nào.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Website</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>#{user.id}</td>
                <td>
                  <p>{user.name}</p>
                  <small>User #{user.id}</small>
                </td>
                <td>{user.email}</td>
                <td>
                  {user.website ? (
                    <a
                      href={`https://${user.website.replace(/^https?:\/\//, '')}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {user.website}
                    </a>
                  ) : (
                    'N/A'
                  )}
                </td>
                <td>Active</td>
                <td>
                  <button type="button" onClick={() => onEdit?.(user)}>
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(user.id)}
                  >
                    Delete
                  </button>
                  <Link to={`/users/${user.id}`}>View</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};
