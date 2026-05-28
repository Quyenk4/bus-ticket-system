import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Banknote, 
  Edit2, 
  Power, 
  PowerOff,
  MapPin,
  Calendar,
  Clock,
  CarFront,
  Tag,
  AlertCircle
} from 'lucide-react';
import fareApi from '../../../api/fareApi';
import FareFormModal from './components/FareFormModal';
import routeApi from '../../../api/routeApi';
import { useAuth } from '../../../context/AuthContext';

const formatCurrency = (amount) => {
  if (amount === undefined || amount === null) return '';
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
};

const typeLabels = {
  SEAT_16: 'Xe ghế ngồi 16 chỗ',
  SEAT_29: 'Xe ghế ngồi 29 chỗ',
  SEAT_45: 'Xe ghế ngồi 45 chỗ',
  SLEEPER_34: 'Xe giường nằm 34 chỗ',
  SLEEPER_40: 'Xe giường nằm 40 chỗ',
  VIP_22: 'Xe VIP 22 chỗ'
};

const FareDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.roles?.includes('ADMIN');

  const [fare, setFare] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [routes, setRoutes] = useState([]);

  const fetchFareDetail = async () => {
    setLoading(true);
    try {
      const response = await fareApi.getFareById(id);
      const data = response.data || response;
      setFare(data);
      setError(null);
    } catch (err) {

      setError(err.response?.data?.message || 'Không thể tải thông tin cấu hình giá');
    } finally {
      setLoading(false);
    }
  };

  const fetchRoutes = async () => {
    try {
      const response = await routeApi.getAllRoutes({ active: true, size: 1000 });
      if (response && Array.isArray(response.content)) {
        setRoutes(response.content);
      }
    } catch (err) {

    }
  };

  useEffect(() => {
    fetchFareDetail();
    fetchRoutes();
  }, [id]);

  const handleEdit = async (data) => {
    try {
      await fareApi.updateFare(id, data);
      setIsModalOpen(false);
      fetchFareDetail();
    } catch (err) {

      alert(err.response?.data?.message || 'Cập nhật giá vé thất bại');
      throw err;
    }
  };

  const handleToggleStatus = async () => {
    const actionText = fare.active ? 'vô hiệu hóa' : 'kích hoạt lại';
    if (!window.confirm(`Bạn có chắc muốn ${actionText} bảng giá này không?`)) {
      return;
    }
    try {
      const nextStatus = !fare.active;
      await fareApi.updateFareStatus(id, nextStatus);
      fetchFareDetail();
    } catch (err) {

      alert(err.response?.data?.message || err.message || 'Đổi trạng thái giá vé thất bại');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-gray-500 font-medium">Đang tải thông tin cấu hình giá...</div>
      </div>
    );
  }

  if (error || !fare) {
    return (
      <div className="bg-red-50 text-red-600 p-6 rounded-xl border border-red-200 text-center max-w-2xl mx-auto mt-10">
        <AlertCircle className="w-10 h-10 mx-auto mb-4 opacity-50" />
        <h3 className="text-lg font-bold mb-2">Đã xảy ra lỗi</h3>
        <p>{error || 'Không tìm thấy cấu hình giá'}</p>
        <button 
          onClick={() => navigate('/internal/admin/fares')}
          className="mt-6 px-4 py-2 bg-white text-red-600 border border-red-200 rounded-lg hover:bg-red-50 font-medium transition-colors"
        >
          Quay lại danh sách
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/internal/admin/fares')}
          className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Quay lại danh sách</span>
        </button>
        
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsModalOpen(true)}
            disabled={!isAdmin}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold shadow-sm transition-all duration-200 ${
              isAdmin 
                ? 'bg-amber-500 hover:bg-amber-600 text-white' 
                : 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
            }`}
            title={!isAdmin ? "Bạn không có quyền thực hiện chức năng này" : "Chỉnh sửa"}
          >
            <Edit2 className="w-4 h-4" />
            <span>Chỉnh Sửa</span>
          </button>
          
          <button
            onClick={handleToggleStatus}
            disabled={!isAdmin}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold shadow-sm transition-all duration-200 ${
              !isAdmin 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
                : fare.active
                  ? 'bg-red-50 hover:bg-red-100 text-red-600 border border-red-200'
                  : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-600 border border-emerald-200'
            }`}
            title={!isAdmin ? "Bạn không có quyền thực hiện chức năng này" : (fare.active ? 'Tạm ngưng' : 'Kích hoạt lại')}
          >
            {fare.active ? (
              <>
                <PowerOff className="w-4 h-4" />
                <span>Tạm Ngưng</span>
              </>
            ) : (
              <>
                <Power className="w-4 h-4" />
                <span>Kích Hoạt Lại</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-primary-dark to-primary p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mt-20 -mr-20"></div>
          
          <div className="flex justify-between items-start relative z-10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Banknote className="w-8 h-8 text-secondary" />
                <h1 className="text-3xl font-bold tracking-tight">{fare.code}</h1>
              </div>
              <p className="text-primary-100 mt-2 text-lg">
                Tuyến: {fare.routeName || fare.routeId}
              </p>
            </div>
            
            <div className="flex flex-col items-end gap-2">
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold shadow-sm ${
                  fare.active
                    ? 'bg-emerald-400/20 text-emerald-100 border border-emerald-400/30'
                    : 'bg-red-400/20 text-red-100 border border-red-400/30'
                }`}
              >
                {fare.active ? 'Đang áp dụng' : 'Tạm ngưng'}
              </span>
              <span className="text-3xl font-extrabold text-secondary mt-2">
                {formatCurrency(fare.price)}
              </span>
            </div>
          </div>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2 flex items-center gap-2">
              <CarFront className="w-5 h-5 text-gray-400" />
              Thông Tin Phương Tiện
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="w-32 text-gray-500 font-medium">Loại xe:</span>
                <span className="font-semibold text-gray-900">
                  {fare.busTypeLabel || typeLabels[fare.busType] || fare.busType}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2 flex items-center gap-2">
              <Clock className="w-5 h-5 text-gray-400" />
              Thông Tin Hệ Thống
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="w-32 text-gray-500 font-medium">Tiền tệ:</span>
                <span className="font-semibold text-gray-900 bg-gray-100 px-2 py-0.5 rounded text-sm">
                  {fare.currency || 'VND'}
                </span>
              </div>
              <div className="flex items-start">
                <span className="w-32 text-gray-500 font-medium">Ngày tạo:</span>
                <span className="font-medium text-gray-900">
                  {fare.createdAt ? new Date(fare.createdAt).toLocaleString('vi-VN') : 'N/A'}
                </span>
              </div>
              <div className="flex items-start">
                <span className="w-32 text-gray-500 font-medium">Cập nhật:</span>
                <span className="font-medium text-gray-900">
                  {fare.updatedAt ? new Date(fare.updatedAt).toLocaleString('vi-VN') : 'N/A'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FareFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleEdit}
        fare={fare}
        routes={routes}
      />
    </div>
  );
};

export default FareDetailPage;
