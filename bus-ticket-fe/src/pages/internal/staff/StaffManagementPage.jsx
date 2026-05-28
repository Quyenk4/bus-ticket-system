import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  TrendingUp,
  CheckCircle2,
  XCircle,
  Eye,
  Edit2,
  Power,
  Trash2,
  UserCheck,
  UserX
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import staffProfileApi from '../../../api/staffProfileApi';
import { useAuth } from '../../../context/AuthContext';
import StaffProfileFormModal from './components/StaffProfileFormModal';
import LinkStaffUserModal from './components/LinkStaffUserModal';
import { 
  getPositionBadgeStyles, 
  getStatusBadgeStyles, 
  getLinkedBadgeStyles 
} from '../../../utils/staffUtils';

const StaffManagementPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.roles?.includes('ADMIN');

  // Staff List and Filters
  const [staffList, setStaffList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Search & Filter State
  const [searchInput, setSearchInput] = useState('');
  const [debouncedKeyword, setDebouncedKeyword] = useState('');
  const [filters, setFilters] = useState({
    position: 'all',
    active: 'all'
  });

  // Stats Data
  const [allStaffForStats, setAllStaffForStats] = useState([]);

  // Pagination State
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalPages: 1,
    totalItems: 0
  });

  // Modal State
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);
  const [linkStaffId, setLinkStaffId] = useState(null);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedKeyword(searchInput);
      setPagination(prev => ({ ...prev, page: 1 }));
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Fetch stats data
  const fetchStatsData = async () => {
    try {
      const response = await staffProfileApi.getAllStaffProfiles({ page: 0, size: 1000 });
      const pageData = response || {};
      const content = Array.isArray(pageData.content) 
        ? pageData.content 
        : Array.isArray(pageData) 
          ? pageData 
          : [];
      setAllStaffForStats(content);
    } catch (err) {

    }
  };

  // Fetch staff list
  const fetchStaffProfiles = async () => {
    setLoading(true);
    try {
      const params = {
        page: pagination.page - 1,
        size: pagination.limit,
        keyword: debouncedKeyword || undefined,
        position: filters.position === 'all' ? undefined : filters.position,
        active: filters.active === 'all' ? undefined : filters.active === 'active'
      };

      const response = await staffProfileApi.getAllStaffProfiles(params);
      const pageData = response || {};
      const content = Array.isArray(pageData.content) 
        ? pageData.content 
        : Array.isArray(pageData) 
          ? pageData 
          : [];

      const totalElements = pageData.totalElements !== undefined ? pageData.totalElements : content.length;
      const totalPages = pageData.totalPages !== undefined ? pageData.totalPages : 1;

      // Pagination safety fallback: if current page is empty but we have items, fallback to page 1
      if (content.length === 0 && totalElements > 0 && pagination.page > 1) {
        setPagination(prev => ({ ...prev, page: 1 }));
        return;
      }

      setStaffList(content);
      setError(null);
      setPagination(prev => ({
        ...prev,
        totalPages: totalPages,
        totalItems: totalElements
      }));
    } catch (err) {

      setError(err.response?.data?.message || err.message || 'Tải danh sách nhân sự thất bại');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatsData();
  }, []);

  useEffect(() => {
    fetchStaffProfiles();
  }, [pagination.page, debouncedKeyword, filters.position, filters.active]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setPagination(prev => ({ ...prev, page: newPage }));
    }
  };

  const handleOpenAddModal = () => {
    if (!isAdmin) return;
    setSelectedStaff(null);
    setIsFormModalOpen(true);
  };

  const handleOpenEditModal = (staff) => {
    if (!isAdmin) return;
    setSelectedStaff(staff);
    setIsFormModalOpen(true);
  };

  const handleOpenLinkModal = (staffId) => {
    if (!isAdmin) return;
    setLinkStaffId(staffId);
    setIsLinkModalOpen(true);
  };

  const handleFormSubmit = async (payload) => {
    try {
      if (selectedStaff) {
        await staffProfileApi.updateStaffProfile(selectedStaff.id, payload);
      } else {
        await staffProfileApi.createStaffProfile(payload);
      }
      setIsFormModalOpen(false);
      setSelectedStaff(null);
      fetchStaffProfiles();
      fetchStatsData();
    } catch (err) {

      const msg = err.response?.data?.message || err.message || 'Thao tác thất bại';
      alert(`Thao tác thất bại: ${msg}`);
    }
  };

  const handleToggleStatus = async (staff) => {
    if (!isAdmin) return;
    const actionText = staff.active ? 'tạm ngưng' : 'kích hoạt lại';
    if (!window.confirm(`Bạn có chắc muốn ${actionText} nhân viên này không?`)) {
      return;
    }
    try {
      await staffProfileApi.updateStaffProfileStatus(staff.id, !staff.active);
      fetchStaffProfiles();
      fetchStatsData();
    } catch (err) {

      alert(err.response?.data?.message || err.message || 'Đổi trạng thái thất bại');
    }
  };

  const handleLinkUser = async (userId) => {
    if (!isAdmin || !linkStaffId) return;
    await staffProfileApi.linkUser(linkStaffId, userId);
    fetchStaffProfiles();
    fetchStatsData();
    setIsLinkModalOpen(false);
    setLinkStaffId(null);
  };

  const handleUnlinkUser = async (staff) => {
    if (!isAdmin) return;
    if (!window.confirm(`Bạn có chắc muốn hủy liên kết tài khoản cho nhân viên ${staff.fullName} không?`)) {
      return;
    }
    try {
      await staffProfileApi.unlinkUser(staff.id);
      fetchStaffProfiles();
      fetchStatsData();
    } catch (err) {

      alert(err.response?.data?.message || err.message || 'Hủy liên kết tài khoản thất bại');
    }
  };

  const handleDeleteStaff = async (staff) => {
    if (!isAdmin) return;
    // Explaining carefully: "Hành động này chỉ xóa mềm hồ sơ nhân viên, không xóa tài khoản đăng nhập."
    const confirmation = window.confirm(
      `CẢNH BÁO: Bạn có chắc muốn xóa hồ sơ nhân viên ${staff.fullName}?\n\n` +
      `* Hành động này chỉ xóa mềm hồ sơ nhân viên, không xóa tài khoản đăng nhập.`
    );
    if (!confirmation) return;

    try {
      await staffProfileApi.deleteStaffProfile(staff.id);
      
      // Pagination safety fallback: if deleting the last item on the current page,
      // auto fallback to previous page if needed.
      const isLastItemOnPage = staffList.length === 1;
      if (isLastItemOnPage && pagination.page > 1) {
        setPagination(prev => ({ ...prev, page: prev.page - 1 }));
      } else {
        fetchStaffProfiles();
      }
      fetchStatsData();
    } catch (err) {

      alert(err.response?.data?.message || err.message || 'Xóa hồ sơ nhân viên thất bại');
    }
  };

  const handleResetFilters = () => {
    setSearchInput('');
    setFilters({
      position: 'all',
      active: 'all'
    });
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  // Stats Calculations
  const totalStaffCount = allStaffForStats.length;
  const activeStaffCount = allStaffForStats.filter(s => s.active).length;
  const inactiveStaffCount = totalStaffCount - activeStaffCount;

  // Local Vietnamese position mapper for stats or list
  const getPositionLabel = (pos) => {
    switch (pos) {
      case 'TICKET_SELLER': return 'Bán vé';
      case 'OPERATOR': return 'Điều hành';
      case 'CHECKIN_STAFF': return 'Soát vé';
      case 'MANAGER': return 'Quản lý';
      default: return pos || '—';
    }
  };

  return (
    <div className="space-y-6 select-none max-w-full overflow-hidden">
      {/* Title & Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Users className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
            <span>Quản Lý Nhân Viên</span>
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Quản lý hồ sơ nghiệp vụ nhân viên, phân vai công việc và liên kết tài khoản hệ thống.
          </p>
        </div>

        {/* Hide Create Button for Staff role */}
        {isAdmin && (
          <button
            onClick={handleOpenAddModal}
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold shadow-md hover:shadow-lg transition-all duration-200"
          >
            <Plus className="w-5 h-5" />
            <span>Thêm Nhân Viên</span>
          </button>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-250 hover:border-primary/20 shadow-sm flex items-center gap-4 hover:shadow-md transition-all">
          <div className="w-11 h-11 rounded-xl bg-primary-light/10 flex items-center justify-center text-primary">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest block">
              Tổng số nhân sự
            </span>
            <span className="text-xl sm:text-2xl font-black text-gray-800">{totalStaffCount}</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-250 hover:border-emerald-250 shadow-sm flex items-center gap-4 hover:shadow-md transition-all">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest block">
              Đang làm việc
            </span>
            <span className="text-xl sm:text-2xl font-black text-emerald-600">
              {activeStaffCount} <span className="text-xs text-gray-400 font-normal">/ {totalStaffCount}</span>
            </span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-250 hover:border-rose-250 shadow-sm flex items-center gap-4 hover:shadow-md transition-all">
          <div className="w-11 h-11 rounded-xl bg-rose-50 flex items-center justify-center text-rose-500">
            <XCircle className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest block">
              Tạm ngưng hoạt động
            </span>
            <span className="text-xl sm:text-2xl font-black text-rose-600">{inactiveStaffCount}</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-4 xl:space-y-0 xl:flex xl:items-center xl:justify-between gap-4">
        {/* Search */}
        <div className="relative w-full xl:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Tìm theo mã, tên, SĐT, email..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white text-gray-900"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto justify-start xl:justify-end">
          <div className="flex items-center gap-1 text-gray-500 text-xs font-bold uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5" />
            <span>Bộ lọc:</span>
          </div>

          <select
            value={filters.position}
            onChange={(e) => {
              setFilters(prev => ({ ...prev, position: e.target.value }));
              setPagination(prev => ({ ...prev, page: 1 }));
            }}
            className="border border-gray-300 rounded-xl text-sm font-semibold px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-gray-800 min-w-[140px]"
          >
            <option value="all">Tất cả Vị trí</option>
            <option value="TICKET_SELLER">Nhân viên bán vé</option>
            <option value="OPERATOR">Nhân viên điều hành</option>
            <option value="CHECKIN_STAFF">Nhân viên soát vé</option>
            <option value="MANAGER">Quản lý</option>
          </select>

          <select
            value={filters.active}
            onChange={(e) => {
              setFilters(prev => ({ ...prev, active: e.target.value }));
              setPagination(prev => ({ ...prev, page: 1 }));
            }}
            className="border border-gray-300 rounded-xl text-sm font-semibold px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-gray-800 min-w-[140px]"
          >
            <option value="all">Tất cả Trạng thái</option>
            <option value="active">Đang hoạt động</option>
            <option value="inactive">Tạm ngưng</option>
          </select>

          {(searchInput || filters.position !== 'all' || filters.active !== 'all') && (
            <button
              onClick={handleResetFilters}
              className="text-xs font-extrabold text-primary hover:text-primary-dark underline cursor-pointer px-2 py-1"
            >
              Thiết lập lại
            </button>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      {loading ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden p-8 flex flex-col items-center justify-center min-h-[300px]">
          <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin mb-3"></div>
          <p className="text-xs font-bold text-gray-400">Đang nạp hồ sơ nhân viên...</p>
        </div>
      ) : error ? (
        <div className="p-6 bg-rose-50 border border-rose-200 text-rose-700 rounded-2xl text-center font-bold text-sm">
          {error}
          <button 
            onClick={fetchStaffProfiles}
            className="ml-4 underline hover:text-rose-900 cursor-pointer"
          >
            Thử lại
          </button>
        </div>
      ) : staffList.length === 0 ? (
        // Proper Empty State Illustration Card
        <div className="bg-white rounded-2xl shadow-sm border border-gray-250 p-16 text-center flex flex-col items-center justify-center">
          <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4 text-gray-400 shadow-inner">
            <Users className="w-8 h-8" />
          </div>
          <h3 className="text-base font-black text-gray-800 mb-1">
            {debouncedKeyword || filters.position !== 'all' || filters.active !== 'all' 
              ? "Không tìm thấy nhân viên phù hợp." 
              : "Chưa có hồ sơ nhân viên nào."}
          </h3>
          <p className="text-xs text-gray-400 font-semibold max-w-sm leading-relaxed mt-1">
            {debouncedKeyword || filters.position !== 'all' || filters.active !== 'all'
              ? "Vui lòng kiểm tra lại từ khóa tìm kiếm hoặc thay đổi điều kiện bộ lọc của bạn."
              : "Hãy tạo hồ sơ đầu tiên cho nhân viên để bắt đầu quản lý danh mục nhân sự của bạn."}
          </p>
          {(debouncedKeyword || filters.position !== 'all' || filters.active !== 'all') && (
            <button
              onClick={handleResetFilters}
              className="mt-4 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs rounded-xl transition-all"
            >
              Xóa bộ lọc tìm kiếm
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Table for Large Screens (hidden on screen sizes <= 768px to prevent overflow) */}
          <div className="hidden md:block bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/70 border-b border-gray-200 select-none">
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Mã Nhân Viên</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Họ và Tên</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Số Điện Thoại</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Vị Trí</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Trạng Thái</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Liên Kết</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Thao Tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {staffList.map((staff) => (
                    <tr key={staff.id} className="hover:bg-gray-50/50 transition-colors duration-150">
                      <td className="px-6 py-4">
                        <span className="font-bold text-primary text-sm">{staff.staffCode || '—'}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-bold text-gray-800 text-sm">{staff.fullName || '—'}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-semibold text-gray-700 text-xs">{staff.phone || '—'}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black border uppercase tracking-wider ${getPositionBadgeStyles(staff.position)}`}>
                          {getPositionLabel(staff.position)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black border ${getStatusBadgeStyles(staff.active)}`}>
                          {staff.active ? 'Hoạt động' : 'Tạm ngưng'}
                        </span>
                      </td>
                      <td className="px-6 py-4 max-w-[200px]">
                        {staff.userId ? (
                          <div className="flex flex-col min-w-0">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black border w-max ${getLinkedBadgeStyles(staff.userId)}`}>
                              Đã liên kết
                            </span>
                            <span className="text-[10px] font-medium text-gray-400 font-mono mt-0.5 truncate block" title={staff.userEmail || ''}>
                              {staff.userEmail || '—'}
                            </span>
                          </div>
                        ) : (
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black border ${getLinkedBadgeStyles(null)}`}>
                            Chưa liên kết
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* Eye / View Details is accessible to both ADMIN and STAFF */}
                          <button
                            onClick={() => navigate(`/internal/admin/staff/${staff.id}`)}
                            className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-100"
                            title="Xem chi tiết"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {/* Write operations are strictly for ADMIN role only */}
                          {isAdmin ? (
                            <>
                              <button
                                onClick={() => handleOpenEditModal(staff)}
                                className="p-1.5 text-amber-600 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors border border-amber-100"
                                title="Chỉnh sửa hồ sơ"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>

                              {staff.userId ? (
                                <button
                                  onClick={() => handleUnlinkUser(staff)}
                                  className="p-1.5 text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors border border-rose-100"
                                  title="Hủy liên kết tài khoản"
                                >
                                  <UserX className="w-4 h-4" />
                                </button>
                              ) : (
                                <button
                                  onClick={() => handleOpenLinkModal(staff.id)}
                                  className="p-1.5 text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors border border-emerald-100"
                                  title="Liên kết tài khoản"
                                >
                                  <UserCheck className="w-4 h-4" />
                                </button>
                              )}

                              <button
                                onClick={() => handleToggleStatus(staff)}
                                className={`p-1.5 rounded-lg transition-colors border ${
                                  staff.active 
                                    ? 'text-red-500 bg-red-50 hover:bg-red-100 border-red-100' 
                                    : 'text-emerald-500 bg-emerald-50 hover:bg-emerald-100 border-emerald-100'
                                }`}
                                title={staff.active ? "Tạm dừng hoạt động" : "Kích hoạt hoạt động"}
                              >
                                <Power className="w-4 h-4" />
                              </button>

                              <button
                                onClick={() => handleDeleteStaff(staff)}
                                className="p-1.5 text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors border border-rose-150"
                                title="Xóa hồ sơ (Xóa mềm)"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Cards for Mobile & Small Screens (widths <= 768px, perfect for 375px) */}
          <div className="block md:hidden space-y-4">
            {staffList.map((staff) => (
              <div 
                key={staff.id} 
                className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-3.5 hover:shadow-md transition-shadow relative overflow-hidden"
              >
                {/* Visual indicator bar depending on position */}
                <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                  staff.position === 'MANAGER' ? 'bg-amber-400' :
                  staff.position === 'CHECKIN_STAFF' ? 'bg-emerald-500' :
                  staff.position === 'OPERATOR' ? 'bg-purple-500' : 'bg-blue-500'
                }`} />

                {/* Card Title block */}
                <div className="flex items-start justify-between min-w-0 gap-2">
                  <div className="min-w-0">
                    <span className="font-extrabold text-xs text-primary block truncate font-mono">
                      {staff.staffCode || '—'}
                    </span>
                    <span className="font-bold text-sm text-gray-800 block mt-0.5 truncate">
                      {staff.fullName || '—'}
                    </span>
                  </div>
                  
                  {/* Badges container with clean wrap support */}
                  <div className="flex flex-col gap-1 items-end shrink-0 select-none">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black border uppercase tracking-wider ${getPositionBadgeStyles(staff.position)}`}>
                      {getPositionLabel(staff.position)}
                    </span>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black border ${getStatusBadgeStyles(staff.active)}`}>
                      {staff.active ? 'Hoạt động' : 'Tạm ngưng'}
                    </span>
                  </div>
                </div>

                {/* Details Section */}
                <div className="pt-2 border-t border-gray-100 grid grid-cols-2 gap-y-2 gap-x-4 text-xs font-semibold text-gray-600">
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase tracking-wider block font-bold">Số điện thoại</span>
                    <span className="text-gray-800 font-bold block mt-0.5">{staff.phone || '—'}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase tracking-wider block font-bold">Tài khoản</span>
                    <span className="block mt-0.5 truncate text-[10px] font-mono text-gray-500" title={staff.userEmail || ''}>
                      {staff.userId ? (staff.userEmail || 'Đã liên kết') : 'Chưa liên kết'}
                    </span>
                  </div>
                </div>

                {/* Action Block - clean stack buttons, no clipped dropdowns */}
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2 flex-wrap">
                  <button
                    onClick={() => navigate(`/internal/admin/staff/${staff.id}`)}
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold text-blue-600 bg-blue-50 border border-blue-100 rounded-xl hover:bg-blue-100 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Chi tiết</span>
                  </button>

                  {isAdmin && (
                    <>
                      <button
                        onClick={() => handleOpenEditModal(staff)}
                        className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold text-amber-600 bg-amber-50 border border-amber-105 rounded-xl hover:bg-amber-100 transition-colors"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>Sửa</span>
                      </button>

                      <button
                        onClick={() => handleDeleteStaff(staff)}
                        className="p-2 text-rose-700 bg-rose-50 border border-rose-150 rounded-xl hover:bg-rose-100 transition-colors"
                        title="Xóa hồ sơ"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          {pagination.totalPages > 1 && (
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-t border-gray-100 pt-4 gap-4">
              <span className="text-[11px] font-extrabold text-gray-500 uppercase tracking-widest block text-center sm:text-left select-none">
                Hiển thị {staffList.length} / {pagination.totalItems} nhân sự
              </span>

              <div className="flex items-center justify-center gap-1.5 select-none">
                <button
                  onClick={() => handlePageChange(pagination.page - 1)}
                  disabled={pagination.page === 1}
                  className="p-2 border border-gray-300 rounded-xl hover:bg-gray-50 disabled:opacity-40 disabled:hover:bg-transparent transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 text-gray-600" />
                </button>
                
                <div className="flex items-center gap-1">
                  {[...Array(pagination.totalPages)].map((_, idx) => {
                    const pageNum = idx + 1;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        className={`w-9 h-9 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer ${
                          pagination.page === pageNum
                            ? 'bg-primary text-white shadow-sm font-black'
                            : 'border border-gray-300 hover:bg-gray-50 text-gray-700'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => handlePageChange(pagination.page + 1)}
                  disabled={pagination.page === pagination.totalPages}
                  className="p-2 border border-gray-300 rounded-xl hover:bg-gray-50 disabled:opacity-40 disabled:hover:bg-transparent transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Form Modal (Add / Edit) */}
      <StaffProfileFormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        onSubmit={handleFormSubmit}
        staff={selectedStaff}
      />

      {/* Link Account Modal */}
      <LinkStaffUserModal
        isOpen={isLinkModalOpen}
        onClose={() => {
          setIsLinkModalOpen(false);
          setLinkStaffId(null);
        }}
        onLink={handleLinkUser}
        staffProfileId={linkStaffId}
      />
    </div>
  );
};

export default StaffManagementPage;
