import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchUserById } from '../../features/users/usersSlice';
import type { ReactNode } from 'react';

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { selectedUser, detailLoading, detailError } = useAppSelector(
    (state) => state.users
  );

  useEffect(() => {
    if (id !== undefined) dispatch(fetchUserById(id));
  }, [dispatch, id]);

  if (detailLoading) {
    return <p className="p-6">Đang tải dữ liệu...</p>;
  }

  if (detailError) {
    return (
      <div className="p-6">
        <p className="text-red-500">{detailError}</p>
        <button onClick={() => navigate('/users')}>Quay lại danh sách</button>
      </div>
    );
  }

  if (!selectedUser) {
    return <p className="p-6">Không tìm thấy user.</p>;
  }

  const { name, username, email, phone, website, address, company } =
    selectedUser;

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Chi tiết User #{id}</h1>

      <div className="grid gap-4 rounded-xl bg-white p-6 shadow sm:grid-cols-2">
        <Info label="Họ tên" value={name} />
        <Info label="Username" value={username} />
        <Info label="Email" value={email} />
        <Info label="Điện thoại" value={phone} />
        <Info label="Website" value={website} />
        <Info
          label="Địa chỉ"
          value={
            address
              ? `${address.street}, ${address.suite}, ${address.city}`
              : ''
          }
        />
        <Info label="Công ty" value={company?.name} />
      </div>

      <button
        onClick={() => navigate('/users')}
        className="mt-6 rounded bg-blue-600 px-4 py-2 text-white"
      >
        Quay lại danh sách
      </button>
    </div>
  );
};

interface InfoProps {
  label: string;
  value?: ReactNode;
}

const Info = ({ label, value }: InfoProps) => (
  <div className="rounded-lg border p-4">
    <p className="text-sm text-gray-500">{label}</p>
    <p className="mt-1 font-medium">{value || 'N/A'}</p>
  </div>
);

export default UserDetail;
