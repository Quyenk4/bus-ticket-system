import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  UserCheck, 
  UserX, 
  UserMinus,
  Shield, 
  Bus, 
  UserCog, 
  Search, 
  RotateCcw, 
  Plus, 
  AlertTriangle,
  RefreshCw
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useAuth } from '../../../context/AuthContext';
import userManagementApi from '../../../api/userManagementApi';
import UserTable from '../../../components/user-management/UserTable';
import UserDetailModal from '../../../components/user-management/UserDetailModal';
import DashboardStatCard from '../../../components/internal/DashboardStatCard';

const UserManagementPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  // Auth context check
  const currentUserId = user?.userId;

  // Listing page states
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Search & Filters state
  const [search, setSearch] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [page, setPage] = useState(1);
  const limit = 10;
  const [totalPages, setTotalPages] = useState(1);

  // Global user counts state for KPIs
  const [stats, setStats] = useState({
    total: 0,
    admin: 0,
    staff: 0,
    driver: 0,
    customer: 0,
    active: 0,
    locked: 0
  });
  const [statsLoading, setStatsLoading] = useState(true);

  // Inline inspection details modal
  const [viewUserId, setViewUserId] = useState(null);

  // Fetch full system list to calculate total KPI stats
  const fetchKPIStats = async () => {
    try {
      setStatsLoading(true);
      const res = await userManagementApi.getAll({ page: 0, size: 1000 });
      if (res && Array.isArray(res.content)) {
        const list = res.content;
        setStats({
          total: list.length,
          admin: list.filter(u => u.role === 'ADMIN').length,
          staff: list.filter(u => u.role === 'STAFF').length,
          driver: list.filter(u => u.role === 'DRIVER').length,
          customer: list.filter(u => u.role === 'CUSTOMER').length,
          active: list.filter(u => u.active).length,
          locked: list.filter(u => !u.active).length
        });
      }
    } catch (e) {

    } finally {
      setStatsLoading(false);
    }
  };

  // Fetch paginated user rows
  const fetchUsersList = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const params = {
        page: page - 1,
        size: limit,
        keyword: search || undefined,
        role: filterRole !== 'all' ? filterRole : undefined,
        active: filterStatus !== 'all' ? (filterStatus === 'active') : undefined
      };
      
      const res = await userManagementApi.getAll(params);
      if (res && Array.isArray(res.content)) {
        setUsers(res.content);
        setTotalPages(res.totalPages || 1);
      } else {
        setError('Đữ liệu trả về không hợp lệ');
      }
    } catch (err) {

      setError('Tải danh sách người dùng thất bại');
      toast.error('Không thể tải danh sách tài khoản');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchKPIStats();
  }, []);

  useEffect(() => {
    fetchUsersList();
  }, [page, filterRole, filterStatus]);

  // Debounced search trigger (controlled submit helper)
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchUsersList();
  };

  const handleResetFilters = () => {
    setSearch('');
    setFilterRole('all');
    setFilterStatus('all');
    setPage(1);
    // Directly trigger fetches
    setTimeout(() => {
      fetchUsersList();
    }, 50);
  };

  const handleCreate = () => {
    navigate('/internal/admin/users/create');
  };

  const handleEdit = (id) => {
    navigate(`/internal/admin/users/${id}/edit`);
  };

  const handleView = (id) => {
    setViewUserId(id);
  };

  // ----------------------------------------------------
  // BUSINESS RULES & CRITICAL SAFETY TRIGGERS
  // ----------------------------------------------------

  const handleToggleStatus = async (userItem) => {
    // Rule A: Locking self check
    if (userItem.userId === currentUserId) {
      toast.error('Bạn không thể tự khóa tài khoản của chính mình!', { id: 'lock-self-err' });
      return;
    }

    // Rule B: Last Admin security check
    if (userItem.role === 'ADMIN' && userItem.active && stats.admin <= 1) {
      toast.error('Không thể khóa tài khoản ADMIN duy nhất còn hoạt động trong hệ thống!', { id: 'last-admin-err' });
      return;
    }

    const confirm = window.confirm(`Bạn có chắc muốn ${userItem.active ? 'KHÓA' : 'MỞ KHÓA'} tài khoản của ${userItem.fullName}?`);
    if (!confirm) return;

    try {
      await userManagementApi.updateStatus(userItem.userId, !userItem.active);
      toast.success('Cập nhật trạng thái tài khoản thành công');
      fetchUsersList();
      fetchKPIStats();
    } catch (e) {

      toast.error('Thay đổi trạng thái tài khoản thất bại');
    }
  };

  const handleResetPassword = async (userItem) => {
    // Rule C: Resetting self password check
    if (userItem.userId === currentUserId) {
      toast.error('Không thể đặt lại mật khẩu cho chính mình ở bảng quản trị!', { id: 'pwd-self-err' });
      return;
    }

    const confirm = window.confirm(`Đặt lại mật khẩu cho ${userItem.fullName}? Mật khẩu mới sẽ tự động cập nhật mặc định.`);
    if (!confirm) return;

    try {
      await userManagementApi.resetPassword(userItem.userId);
      toast.success('Đặt lại mật khẩu thành công. Mật khẩu mới mặc định đã được gửi.');
    } catch (e) {

      toast.error('Đặt lại mật khẩu tài khoản thất bại');
    }
  };

  const handleChangeRole = async (userItem, newRole) => {
    // Rule D: Changing self role check
    if (userItem.userId === currentUserId) {
      toast.error('Bạn không thể tự thay đổi vai trò tài khoản của chính mình!', { id: 'role-self-err' });
      return;
    }

    // Rule E: Downgrading last admin check
    if (userItem.role === 'ADMIN' && newRole !== 'ADMIN' && stats.admin <= 1) {
      toast.error('Không thể đổi vai trò của tài khoản ADMIN duy nhất trong hệ thống!', { id: 'role-last-admin-err' });
      return;
    }

    const confirm = window.confirm(`Xác nhận đổi vai trò của ${userItem.fullName} thành ${newRole}?`);
    if (!confirm) return;

    try {
      await userManagementApi.changeRole(userItem.userId, newRole);
      toast.success('Cập nhật vai trò người dùng thành công');
      fetchUsersList();
      fetchKPIStats();
    } catch (e) {

      toast.error('Đổi vai trò tài khoản thất bại');
    }
  };

  return (
    <div className="space-y-6 max-w-full pb-10">
      {/* 1. Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none">
        <div className="space-y-1">
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2.5">
            <Users className="w-8 h-8 text-primary" />
            <span>Phân quyền & Người dùng</span>
          </h1>
          <p className="text-sm text-gray-500 font-medium leading-relaxed max-w-xl">
            Quản trị viên có toàn quyền kiểm soát vai trò nhân viên, hồ sơ tài xế và trạng thái bảo mật của toàn hệ thống.
          </p>
        </div>
        <button
          onClick={handleCreate}
          className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-5 py-3 rounded-xl text-sm transition-all shadow-md self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4.5 h-4.5" />
          <span>Thêm người dùng</span>
        </button>
      </div>

      {/* 2. KPI Cards Grid (7 compact columns) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Tổng tài khoản</span>
          <h3 className="text-xl font-black text-gray-800">{statsLoading ? '...' : stats.total}</h3>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow border-t-2 border-t-indigo-500">
          <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block mb-1">ADMINS</span>
          <h3 className="text-xl font-black text-indigo-700">{statsLoading ? '...' : stats.admin}</h3>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow border-t-2 border-t-blue-500">
          <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest block mb-1">STAFFS</span>
          <h3 className="text-xl font-black text-blue-700">{statsLoading ? '...' : stats.staff}</h3>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow border-t-2 border-t-emerald-500">
          <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block mb-1">DRIVERS</span>
          <h3 className="text-xl font-black text-emerald-700">{statsLoading ? '...' : stats.driver}</h3>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow border-t-2 border-t-gray-500">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">CUSTOMERS</span>
          <h3 className="text-xl font-black text-gray-700">{statsLoading ? '...' : stats.customer}</h3>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow border-l-2 border-l-emerald-500">
          <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest block mb-1">Hoạt động</span>
          <h3 className="text-xl font-black text-emerald-700">{statsLoading ? '...' : stats.active}</h3>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow border-l-2 border-l-rose-500">
          <span className="text-[10px] font-bold text-rose-500 uppercase tracking-widest block mb-1">Đã khóa</span>
          <h3 className="text-xl font-black text-rose-700">{statsLoading ? '...' : stats.locked}</h3>
        </div>
      </div>

      {/* 3. Modern Filter Toolbar Section */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4">
        <form onSubmit={handleSearchSubmit} className="flex flex-col lg:flex-row items-center gap-4">
          {/* Search text field */}
          <div className="relative w-full lg:flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-3.5" />
            <input
              type="text"
              placeholder="Tìm kiếm tài khoản theo họ tên, email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:bg-white transition-colors"
            />
          </div>

          {/* Select role dropdown */}
          <div className="w-full lg:w-48">
            <select
              value={filterRole}
              onChange={(e) => { setFilterRole(e.target.value); setPage(1); }}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-primary"
            >
              <option value="all">Tất cả vai trò</option>
              <option value="ADMIN">ADMIN</option>
              <option value="STAFF">STAFF</option>
              <option value="DRIVER">DRIVER</option>
              <option value="CUSTOMER">CUSTOMER</option>
            </select>
          </div>

          {/* Select status dropdown */}
          <div className="w-full lg:w-48">
            <select
              value={filterStatus}
              onChange={(e) => { setFilterStatus(e.target.value); setPage(1); }}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-primary"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="active">Hoạt động</option>
              <option value="locked">Đã khóa</option>
            </select>
          </div>

          {/* Buttons row */}
          <div className="flex gap-2 w-full lg:w-auto">
            <button
              type="submit"
              className="flex-1 lg:flex-none inline-flex items-center justify-center bg-primary hover:bg-primary-dark text-white font-semibold px-5 py-2.5 rounded-xl text-xs transition-all shadow-sm cursor-pointer"
            >
              Tìm kiếm
            </button>
            <button
              type="button"
              onClick={handleResetFilters}
              className="p-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-500 hover:text-gray-700 transition-colors flex items-center justify-center cursor-pointer"
              title="Làm mới bộ lọc"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>

      {/* 4. Users Data List Table & Mobile card lists */}
      {error && (
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 text-rose-700 flex items-center gap-3 select-none animate-fade-in">
          <AlertTriangle className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm font-semibold">{error}</span>
        </div>
      )}

      <UserTable 
        users={users}
        loading={loading}
        onEdit={handleEdit}
        onView={handleView}
        onToggleStatus={handleToggleStatus}
        onResetPassword={handleResetPassword}
        onChangeRole={handleChangeRole}
        currentUserId={currentUserId}
        adminCount={stats.admin}
      />

      {/* 5. Pagination controls */}
      {!loading && users.length > 0 && (
        <div className="flex items-center justify-between border-t border-gray-150 pt-4 select-none">
          <span className="text-xs text-gray-400 font-bold">
            Trang {page} / {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              disabled={page === 1}
              className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl text-xs font-bold transition-colors disabled:opacity-40 cursor-pointer"
            >
              Trước
            </button>
            <button
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              disabled={page === totalPages}
              className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl text-xs font-bold transition-colors disabled:opacity-40 cursor-pointer"
            >
              Sau
            </button>
          </div>
        </div>
      )}

      {/* 6. Integrated Inline Inspect Detail Overlay Modal */}
      {viewUserId && (
        <UserDetailModal 
          userId={viewUserId} 
          onClose={() => setViewUserId(null)} 
        />
      )}
    </div>
  );
};

export default UserManagementPage;
