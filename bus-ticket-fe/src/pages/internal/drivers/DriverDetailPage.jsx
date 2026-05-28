import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Edit2, 
  Power, 
  CheckCircle2, 
  XCircle,
  IdCard,
  User,
  CreditCard,
  Activity,
  CalendarDays,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';
import driverApi from '../../../api/driverApi';
import { useAuth } from '../../../context/AuthContext';
import DriverStatusBadge from './components/DriverStatusBadge';
import DriverFormModal from './components/DriverFormModal';

const DriverDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.roles?.includes('ADMIN');

  const [driver, setDriver] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const fetchDriverDetail = async () => {
    setLoading(true);
    try {
      const response = await driverApi.getDriverById(id);
      if (response) {
        setDriver(response);
        setError(null);
      } else {
        setError('Không tìm thấy dữ liệu tài xế');
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Tải chi tiết tài xế thất bại');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchDriverDetail();
    }
  }, [id]);

  const handleEditSubmit = async (payload) => {
    try {
      await driverApi.updateDriver(id, payload);
      setIsEditModalOpen(false);
      fetchDriverDetail();
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Cập nhật tài xế thất bại';
      alert(`Thao tác thất bại: ${msg}`);
    }
  };

  const handleToggleStatus = async () => {
    if (!isAdmin) return;
    const actionText = driver.active ? 'tạm ngưng' : 'kích hoạt lại';
    if (!window.confirm(`Bạn có chắc muốn ${actionText} tài xế này không?`)) {
      return;
    }
    try {
      await driverApi.updateDriverStatus(id, !driver.active);
      fetchDriverDetail();
    } catch (err) {
      alert(err.response?.data?.message || err.message || 'Đổi trạng thái thất bại');
    }
  };

  const handleToggleAvailability = async () => {
    if (!isAdmin) return;
    const actionText = driver.available ? 'chuyển sang đang bận' : 'chuyển sang sẵn sàng';
    if (!window.confirm(`Bạn có chắc muốn ${actionText} cho tài xế này không?`)) {
      return;
    }
    try {
      await driverApi.updateDriverAvailability(id, !driver.available);
      fetchDriverDetail();
    } catch (err) {
      alert(err.response?.data?.message || err.message || 'Đổi trạng thái khả dụng thất bại');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !driver) {
    return (
      <div className="p-6 bg-white rounded-xl shadow-sm border border-red-200 flex flex-col items-center">
        <XCircle className="w-12 h-12 text-red-500 mb-4" />
        <h2 className="text-lg font-bold text-gray-900 mb-2">Đã có lỗi xảy ra</h2>
        <p className="text-gray-500 mb-6">{error}</p>
        <button
          onClick={() => navigate('/internal/admin/drivers')}
          className="px-5 py-2.5 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors"
        >
          Quay lại danh sách
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/internal/admin/drivers')}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Quay lại
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsEditModalOpen(true)}
            disabled={!isAdmin}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg shadow-sm transition-colors ${
              isAdmin 
                ? 'bg-amber-100 text-amber-700 hover:bg-amber-200' 
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
            title={isAdmin ? "Chỉnh sửa tài xế" : "Bạn không có quyền thực hiện chức năng này"}
          >
            <Edit2 className="w-4 h-4" />
            Chỉnh sửa
          </button>
          <button
            onClick={handleToggleAvailability}
            disabled={!isAdmin}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg shadow-sm transition-colors ${
              !isAdmin 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : driver.available
                  ? 'bg-orange-100 text-orange-700 hover:bg-orange-200'
                  : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
            }`}
            title={isAdmin ? "Đổi trạng thái khả dụng" : "Bạn không có quyền thực hiện chức năng này"}
          >
            {driver.available ? <XCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
            Đổi trạng thái {driver.available ? 'Bận' : 'Sẵn sàng'}
          </button>
          <button
            onClick={handleToggleStatus}
            disabled={!isAdmin}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg shadow-sm transition-colors ${
              !isAdmin 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : driver.active
                  ? 'bg-red-100 text-red-700 hover:bg-red-200'
                  : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
            }`}
            title={isAdmin ? "Đổi trạng thái làm việc" : "Bạn không có quyền thực hiện chức năng này"}
          >
            <Power className="w-4 h-4" />
            {driver.active ? 'Tạm ngưng' : 'Kích hoạt lại'}
          </button>
        </div>
      </div>

      {/* Driver Title Info */}
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-start justify-between">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 bg-primary-light/20 rounded-2xl flex items-center justify-center text-primary">
            <IdCard className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{driver.fullName}</h1>
            <p className="text-gray-500 font-medium mt-1">Mã NV: {driver.code}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* SECTION 1: Thông tin cá nhân */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm lg:col-span-2 space-y-6">
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 border-b pb-3">
            <User className="w-5 h-5 text-primary" />
            Thông Tin Cá Nhân
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
            <div>
              <p className="text-sm text-gray-500 mb-1 flex items-center gap-2">
                <Phone className="w-4 h-4" /> Số điện thoại
              </p>
              <p className="font-semibold text-gray-900">{driver.phone}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1 flex items-center gap-2">
                <Mail className="w-4 h-4" /> Email
              </p>
              <p className="font-semibold text-gray-900">{driver.email || '—'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1 flex items-center gap-2">
                <CreditCard className="w-4 h-4" /> Số CCCD / CMND
              </p>
              <p className="font-semibold text-gray-900">{driver.nationalId}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1 flex items-center gap-2">
                <CalendarDays className="w-4 h-4" /> Sinh nhật
              </p>
              <p className="font-semibold text-gray-900">
                {driver.dateOfBirth ? new Date(driver.dateOfBirth).toLocaleDateString('vi-VN') : '—'}
                <span className="text-gray-400 font-normal ml-2">({driver.gender})</span>
              </p>
            </div>
            <div className="md:col-span-2">
              <p className="text-sm text-gray-500 mb-1 flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Địa chỉ cư trú
              </p>
              <p className="font-semibold text-gray-900">{driver.address || '—'}</p>
            </div>
          </div>
        </div>

        {/* SECTION 2 & 3: Bằng lái & Vận hành */}
        <div className="space-y-6">
          {/* SECTION 2: Thông tin bằng lái */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 border-b pb-3">
              <IdCard className="w-5 h-5 text-primary" />
              Thông Tin Bằng Lái
            </h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Số GPLX</p>
                <p className="font-bold text-gray-900">{driver.licenseNumber}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Hạng bằng</p>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-bold bg-purple-100 text-purple-800">
                    {driver.licenseClassLabel}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Kinh nghiệm</p>
                  <p className="font-semibold text-gray-900">{driver.yearsOfExperience} năm</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Ngày hết hạn</p>
                <p className={`font-semibold ${new Date(driver.licenseExpiryDate) < new Date() ? 'text-red-600' : 'text-gray-900'}`}>
                  {new Date(driver.licenseExpiryDate).toLocaleDateString('vi-VN')}
                </p>
              </div>
            </div>
          </div>

          {/* SECTION 3: Trạng thái vận hành */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 border-b pb-3">
              <Activity className="w-5 h-5 text-primary" />
              Trạng Thái Vận Hành
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-700">Trạng thái nhân sự</p>
                <DriverStatusBadge type="active" value={driver.active} />
              </div>
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-700">Khả năng nhận chuyến</p>
                <DriverStatusBadge type="available" value={driver.available} />
              </div>
              <div className="pt-4 border-t border-gray-100">
                <p className="text-xs text-gray-500">Ngày tạo hồ sơ: {new Date(driver.createdAt).toLocaleString('vi-VN')}</p>
                <p className="text-xs text-gray-500 mt-1">Cập nhật lần cuối: {new Date(driver.updatedAt).toLocaleString('vi-VN')}</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      <DriverFormModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSubmit={handleEditSubmit}
        driver={driver}
      />
    </div>
  );
};

export default DriverDetailPage;
