import { Outlet } from 'react-router-dom';
import Navbar from '../components/navbar/navbar';

const MainLayout = () => {
  return (
    <div className="min-h-screen">
      <Navbar></Navbar>

      {/* Phần nội dung thay đổi theo URL */}
      <main className="p-6">
        <Outlet></Outlet>
      </main>
    </div>
  );
};

export default MainLayout;
