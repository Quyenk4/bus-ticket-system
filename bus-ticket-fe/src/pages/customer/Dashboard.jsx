import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
const CustomerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/customer/login');
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-primary mb-4">Quyền Chuyên Bán Vé Xe</h1>
      <p className="mb-4 text-gray-600 font-semibold uppercase tracking-widest text-xs">Cổng Khách Hàng</p>
      <p className="mb-4 text-gray-700">Chào mừng, <span className="font-bold text-primary">{user?.fullName}</span>!</p>
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 max-w-md">
        <h2 className="text-xl font-semibold mb-4 border-b pb-2">Thông tin tài khoản</h2>
        <ul className="space-y-2 text-sm">
          <li><span className="text-gray-500">Email:</span> {user?.email}</li>
          <li><span className="text-gray-500">Số điện thoại:</span> {user?.phone}</li>
          <li><span className="text-gray-500">Vai trò:</span> {user?.roles?.join(', ')}</li>
        </ul>
      </div>
      <button 
        onClick={handleLogout}
        className="mt-6 bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg transition-all shadow-md font-bold"
      >
        Đăng xuất
      </button>
    </div>
  );
};

export default CustomerDashboard;
