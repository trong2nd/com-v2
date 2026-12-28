import { Link, useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center max-w-lg">
        <h1 className="text-9xl font-extrabold text-blue-600">404</h1>

        <div className="w-24 h-1 bg-blue-600 mx-auto my-6 rounded-full" />

        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Page Not Found
        </h2>

        <p className="text-gray-500 mb-8 leading-relaxed">
          Xin lỗi, trang bạn đang tìm kiếm không tồn tại hoặc đã được di chuyển.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg
            font-medium hover:bg-blue-700 transition duration-200"
          >
            Về trang chủ
          </Link>

          <button
            onClick={() => navigate(-1)}
            className="px-6 py-3 border border-gray-300
            text-gray-700 rounded-lg font-medium
            hover:bg-gray-100 transition duration-200"
          >
            Quay lại
          </button>
        </div>

        <p className="text-sm text-gray-400 mt-10">Error Code: 404</p>
      </div>
    </div>
  );
};

export default NotFound;
