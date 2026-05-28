import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Edit2, 
  Power, 
  Users, 
  User,
  Phone,
  Mail,
  CalendarDays,
  UserCheck,
  UserX,
  ShieldAlert,
  Activity,
  Trash2
} from 'lucide-react';
import staffProfileApi from '../../../api/staffProfileApi';
import { useAuth } from '../../../context/AuthContext';
import StaffProfileFormModal from './components/StaffProfileFormModal';
import LinkStaffUserModal from './components/LinkStaffUserModal';
import { 
  getPositionBadgeStyles, 
  getStatusBadgeStyles, 
  getLinkedBadgeStyles 
} from '../../../utils/staffUtils';

const StaffDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.roles?.includes('ADMIN');

  const [staff, setStaff] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Modals state
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);

  const fetchStaffDetail = async () => {
    setLoading(true);
    try {
      const response = await staffProfileApi.getStaffProfileById(id);
      if (response) {
        setStaff(response);
        setError(null);
      } else {
        setError('Không tìm thấy dữ liệu nhân sự');
      }
    } catch (err) {

      setError(err.response?.data?.message || err.message || 'Tải chi tiết nhân sự thất bại');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchStaffDetail();
    }
  }, [id]);

  const handleEditSubmit = async (payload) => {
    try {
      await staffProfileApi.updateStaffProfile(id, payload);
      setIsEditModalOpen(false);
      fetchStaffDetail();
    } catch (err) {

      const msg = err.response?.data?.message || err.message || 'Cập nhật thất bại';
      alert(`Cập nhật thất bại: ${msg}`);
    }
  };

  const handleToggleStatus = async () => {
    if (!isAdmin) return;
    const actionText = staff.active ? 'tạm ngưng' : 'kích hoạt lại';
    if (!window.confirm(`Bạn có chắc muốn ${actionText} nhân viên này không?`)) {
      return;
    }
    try {
      await staffProfileApi.updateStaffProfileStatus(id, !staff.active);
      fetchStaffDetail();
    } catch (err) {

      alert(err.response?.data?.message || err.message || 'Đổi trạng thái thất bại');
    }
  };

  const handleLinkUser = async (userId) => {
    if (!isAdmin) return;
    try {
      await staffProfileApi.linkUser(id, userId);
      setIsLinkModalOpen(false);
      fetchStaffDetail();
    } catch (err) {

      alert(err.response?.data?.message || err.message || 'Liên kết tài khoản thất bại');
    }
  };

  const handleUnlinkUser = async () => {
    if (!isAdmin) return;
    if (!window.confirm(`Bạn có chắc muốn hủy liên kết tài khoản đăng nhập cho nhân viên này không?`)) {
      return;
    }
    try {
      await staffProfileApi.unlinkUser(id);
      fetchStaffDetail();
    } catch (err) {

      alert(err.response?.data?.message || err.message || 'Hủy liên kết thất bại');
    }
  };

  const handleDeleteStaff = async () => {
    if (!isAdmin) return;
    const confirmation = window.confirm(
      `CẢNH BÁO: Bạn có chắc muốn xóa hồ sơ nhân viên ${staff.fullName}?\n\n` +
      `* Hành động này chỉ xóa mềm hồ sơ nhân viên, không xóa tài khoản đăng nhập.`
    );
    if (!confirmation) return;

    try {
      await staffProfileApi.deleteStaffProfile(id);
      navigate('/internal/admin/staff');
    } catch (err) {

      alert(err.response?.data?.message || err.message || 'Xóa hồ sơ nhân viên thất bại');
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[300px] py-16 space-y-3">
        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
        <p className="text-xs font-bold text-gray-400">Đang tải thông tin chi tiết...</p>
      </div>
    );
  }

  if (error || !staff) {
    return (
      <div className="p-6 bg-white rounded-2xl shadow-sm border border-red-200 flex flex-col items-center select-none">
        <ShieldAlert className="w-12 h-12 text-red-500 mb-4" />
        <h2 className="text-base font-bold text-gray-900 mb-2">Đã xảy ra lỗi</h2>
        <p className="text-sm font-semibold text-gray-500 mb-6">{error}</p>
        <button
          onClick={() => navigate('/internal/admin/staff')}
          className="px-5 py-2.5 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors"
        >
          Quay lại danh sách
        </button>
      </div>
    );
  }

  const getPositionLabel = (pos) => {
    switch (pos) {
      case 'TICKET_SELLER': return 'Nhân viên bán vé';
      case 'OPERATOR': return 'Nhân viên điều hành';
      case 'CHECKIN_STAFF': return 'Nhân viên soát vé';
      case 'MANAGER': return 'Quản lý';
      default: return pos || '—';
    }
  };

  return (
    <div className="space-y-6 select-none max-w-full overflow-hidden">
      {/* Header and Back Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <button
          onClick={() => navigate('/internal/admin/staff')}
          className="flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold text-gray-650 bg-white border border-gray-300 rounded-xl hover:bg-gray-55 transition-colors shadow-sm w-max"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại</span>
        </button>

        {/* ADMIN control panel; hidden for STAFF read-only mode */}
        {isAdmin ? (
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setIsEditModalOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-xl shadow-sm transition-colors"
            >
              <Edit2 className="w-4 h-4" />
              <span>Chỉnh sửa hồ sơ</span>
            </button>

            {staff.userId ? (
              <button
                onClick={handleUnlinkUser}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl shadow-sm transition-colors"
              >
                <UserX className="w-4 h-4" />
                <span>Hủy liên kết TK</span>
              </button>
            ) : (
              <button
                onClick={() => setIsLinkModalOpen(true)}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-250 rounded-xl shadow-sm transition-colors"
              >
                <UserCheck className="w-4 h-4" />
                <span>Liên kết tài khoản</span>
              </button>
            )}

            <button
              onClick={handleToggleStatus}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl shadow-sm transition-colors border ${
                staff.active
                  ? 'text-red-700 bg-red-50 hover:bg-red-100 border-red-100'
                  : 'text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border-emerald-100'
              }`}
            >
              <Power className="w-4 h-4" />
              <span>{staff.active ? 'Tạm dừng hoạt động' : 'Kích hoạt hoạt động'}</span>
            </button>

            <button
              onClick={handleDeleteStaff}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl shadow-sm transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              <span>Xóa hồ sơ</span>
            </button>
          </div>
        ) : null}
      </div>

      {/* Profile Card Header */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-start gap-4">
        <div className="w-14 h-14 bg-primary-light/10 text-primary rounded-2xl flex items-center justify-center shrink-0">
          <Users className="w-7 h-7" />
        </div>
        <div className="min-w-0">
          <h1 className="text-lg sm:text-xl font-black text-gray-900 truncate">{staff.fullName}</h1>
          <p className="text-xs font-semibold text-gray-400 mt-0.5 block font-mono">
            Mã định danh: {staff.staffCode || '—'}
          </p>
        </div>
      </div>

      {/* Main detail columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Profile Info block */}
        <div className="bg-white p-6 rounded-2xl border border-gray-250 shadow-sm lg:col-span-2 space-y-5">
          <h2 className="text-sm font-bold text-gray-800 flex items-center gap-2 border-b border-gray-100 pb-3">
            <User className="w-4 h-4 text-primary" />
            <span>Thông Tin Nghiệp Vụ</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-6 text-xs font-semibold text-gray-600">
            <div>
              <p className="text-[10px] text-gray-400 uppercase tracking-wider block">Họ và tên nhân sự</p>
              <p className="text-gray-950 font-bold mt-1 text-sm">{staff.fullName || '—'}</p>
            </div>
            <div>
              <p className="text-[10px] text-gray-400 uppercase tracking-wider block">Vị trí đảm nhận</p>
              <div className="mt-1">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[9px] font-black border uppercase tracking-wider ${getPositionBadgeStyles(staff.position)}`}>
                  {getPositionLabel(staff.position)}
                </span>
              </div>
            </div>
            <div>
              <p className="text-[10px] text-gray-400 uppercase tracking-wider block flex items-center gap-1">
                <Phone className="w-3.5 h-3.5" /> Số điện thoại
              </p>
              <p className="text-gray-950 font-bold mt-1 text-sm">{staff.phone || '—'}</p>
            </div>
            <div>
              <p className="text-[10px] text-gray-400 uppercase tracking-wider block flex items-center gap-1">
                <Mail className="w-3.5 h-3.5" /> Email nghiệp vụ
              </p>
              <p className="text-gray-950 font-bold mt-1 text-sm truncate">{staff.email || '—'}</p>
            </div>
          </div>
        </div>

        {/* Sidebar panels */}
        <div className="space-y-6">
          
          {/* System Account Connection */}
          <div className="bg-white p-6 rounded-2xl border border-gray-250 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-gray-800 flex items-center gap-2 border-b border-gray-100 pb-3">
              <UserCheck className="w-4 h-4 text-primary" />
              <span>Tài Khoản Đăng Nhập</span>
            </h2>

            {staff.userId ? (
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-gray-450 uppercase tracking-wider font-bold">Liên kết tài khoản</span>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black border ${getLinkedBadgeStyles(staff.userId)}`}>
                    Đã liên kết
                  </span>
                </div>
                <div className="text-xs font-semibold text-gray-600 space-y-1.5 pt-1.5 border-t border-gray-50">
                  <div>
                    <span className="text-[9px] text-gray-400 block">Email đăng nhập</span>
                    <span className="text-gray-900 font-bold block truncate font-mono mt-0.5">{staff.userEmail || '—'}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-400 block font-bold">Mã tài khoản ID</span>
                    <span className="text-gray-450 font-medium font-mono text-[10px] block mt-0.5 truncate">{staff.userId}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-gray-450 uppercase tracking-wider font-bold">Liên kết tài khoản</span>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black border ${getLinkedBadgeStyles(null)}`}>
                    Chưa liên kết
                  </span>
                </div>
                <p className="text-[11px] font-semibold text-gray-400 leading-relaxed bg-gray-50 p-3 rounded-xl">
                  Nhân sự này chưa được liên kết với bất kỳ tài khoản đăng nhập nào. 
                  Hãy liên kết để nhân sự có thể sử dụng các chức năng nội bộ.
                </p>
                {isAdmin && (
                  <button
                    onClick={() => setIsLinkModalOpen(true)}
                    className="w-full flex items-center justify-center gap-1 px-4 py-2.5 bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-xl text-xs font-bold transition-all shadow-sm"
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Liên kết ngay</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Audit trail details */}
          <div className="bg-white p-6 rounded-2xl border border-gray-250 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-gray-800 flex items-center gap-2 border-b border-gray-100 pb-3">
              <Activity className="w-4 h-4 text-primary" />
              <span>Tiến Trình Hệ Thống</span>
            </h2>

            <div className="space-y-3.5 text-xs font-semibold text-gray-600">
              <div className="flex items-center justify-between">
                <span>Trạng thái hoạt động</span>
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black border ${getStatusBadgeStyles(staff.active)}`}>
                  {staff.active ? 'Hoạt động' : 'Tạm ngưng'}
                </span>
              </div>
              
              <div className="pt-3 border-t border-gray-100 space-y-1.5 text-gray-400">
                <p className="text-[10px] flex items-center justify-between">
                  <span>Ngày tạo hồ sơ:</span>
                  <span className="text-gray-700 font-bold font-mono">
                    {staff.createdAt ? new Date(staff.createdAt).toLocaleString('vi-VN') : '—'}
                  </span>
                </p>
                <p className="text-[10px] flex items-center justify-between">
                  <span>Cập nhật gần nhất:</span>
                  <span className="text-gray-700 font-bold font-mono">
                    {staff.updatedAt ? new Date(staff.updatedAt).toLocaleString('vi-VN') : '—'}
                  </span>
                </p>
                {staff.deletedAt && (
                  <p className="text-[10px] text-rose-500 flex items-center justify-between">
                    <span>Đã bị xóa mềm:</span>
                    <span className="font-bold font-mono">
                      {new Date(staff.deletedAt).toLocaleString('vi-VN')}
                    </span>
                  </p>
                )}
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Edit Form Modal */}
      <StaffProfileFormModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSubmit={handleEditSubmit}
        staff={staff}
      />

      {/* Link Account Modal */}
      <LinkStaffUserModal
        isOpen={isLinkModalOpen}
        onClose={() => setIsLinkModalOpen(false)}
        onLink={handleLinkUser}
        staffProfileId={id}
      />
    </div>
  );
};

export default StaffDetailPage;
