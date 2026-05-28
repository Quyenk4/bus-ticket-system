import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Bus, 
  Edit, 
  Power, 
  AlertTriangle,
  Info
} from 'lucide-react';
import busApi from '../../../api/busApi';
import { useAuth } from '../../../context/AuthContext';
import BusFormModal from './components/BusFormModal';
import SeatLayoutVisualizer from './components/SeatLayoutVisualizer';

const StatusBadge = ({ active }) => {
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-sm font-medium ${
      active ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-gray-100 text-gray-800 border border-gray-200'
    }`}>
      {active ? 'Đang hoạt động' : 'Tạm ngưng'}
    </span>
  );
};

const BusDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.roles?.includes('ADMIN');

  const [bus, setBus] = useState(null);
  const [seats, setSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [seatsError, setSeatsError] = useState(null);
  
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const fetchBusData = async () => {
    setLoading(true);
    try {
      const busRes = await busApi.getBusById(id);
      setBus(busRes);
      setError(null);
      
      try {
        const seatsRes = await busApi.getBusSeats(id);
        setSeats(seatsRes || []);
        setSeatsError(null);
      } catch (seatErr) {
        setSeatsError('Không thể tải sơ đồ ghế');
      }
      
    } catch (err) {
      if (err.response?.status === 404) {
        setError('Không tìm thấy thông tin xe. Có thể xe đã bị xóa hoặc không tồn tại.');
      } else {
        setError(err.message || 'Có lỗi xảy ra khi kết nối máy chủ');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBusData();
  }, [id]);

  const handleEditSubmit = async (payload) => {
    try {
      await busApi.updateBus(id, payload);
      alert('Cập nhật thông tin xe thành công!');
      setIsEditModalOpen(false);
      fetchBusData();
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Có lỗi xảy ra';
      alert(`Cập nhật thất bại: ${msg}`);
    }
  };

  const handleToggleStatus = async () => {
    if (!bus) return;
    
    const newStatus = !bus.active;
    const confirmMsg = newStatus 
      ? 'Bạn có chắc chắn muốn kích hoạt xe này?' 
      : 'Bạn có chắc chắn muốn vô hiệu hóa xe này? Nó sẽ không thể được phân công cho các chuyến đi mới.';
      
    if (!window.confirm(confirmMsg)) {
      return;
    }

    setUpdatingStatus(true);
    try {
      await busApi.updateBusStatus(id, newStatus);
      alert(`Đã ${newStatus ? 'kích hoạt' : 'vô hiệu hóa'} xe thành công!`);
      fetchBusData();
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Có lỗi xảy ra';
      alert(`Thao tác thất bại: ${msg}`);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleToggleSeat = async (seat) => {
    const newStatus = !seat.active;
    const confirmMsg = newStatus
      ? `Bạn có chắc muốn kích hoạt lại ghế ${seat.seatNumber} không?`
      : `Bạn có chắc muốn tạm ngưng ghế ${seat.seatNumber} không?`;

    if (!window.confirm(confirmMsg)) {
      return;
    }

    try {
      await busApi.changeSeatStatus(id, seat.id, newStatus);
      // Reload seats
      const seatsRes = await busApi.getBusSeats(id);
      setSeats(seatsRes || []);
    } catch (err) {
      alert(`Thao tác thất bại: ${err.response?.data?.message || err.message}`);
    }
  };

  if (loading) {
    return (
      <div className="p-12 flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-navy-700"></div>
      </div>
    );
  }

  if (error || !bus) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <button 
          onClick={() => navigate('/internal/admin/buses')}
          className="flex items-center text-navy-600 hover:text-navy-800 mb-6 transition-colors font-medium"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Quay lại danh sách
        </button>
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
          <div className="flex">
            <div className="flex-shrink-0">
              <AlertTriangle className="h-5 w-5 text-red-400" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Đã xảy ra lỗi</h3>
              <p className="text-sm text-red-700 mt-1">{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Back button & Breadcrumb */}
      <div className="flex flex-col gap-2 mb-6">
        <button
          onClick={() => navigate('/internal/admin/buses')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-primary transition-colors self-start"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại danh sách xe</span>
        </button>
      </div>

      {/* Header section */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 relative overflow-hidden mb-6">
        {/* Header decoration bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary to-secondary"></div>

        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mt-2">
          {/* Bus Details */}
          <div className="space-y-4 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono bg-primary-light text-primary font-extrabold text-xs px-2.5 py-1 rounded border border-primary/10">
                {bus.code}
              </span>
              <h2 className="text-2xl font-bold text-gray-900">{bus.name}</h2>
              <StatusBadge active={bus.active} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-4 text-sm text-gray-600 mt-4">
              <div>
                <span className="font-medium text-gray-400 block text-xs uppercase tracking-wider mb-1">Biển số</span>
                <span className="font-semibold text-gray-800 uppercase px-2 py-0.5 bg-gray-100 rounded border border-gray-200 inline-block">{bus.licensePlate}</span>
              </div>
              
              <div>
                <span className="font-medium text-gray-400 block text-xs uppercase tracking-wider mb-1">Loại xe</span>
                <span className="font-semibold text-gray-800">{bus.busTypeLabel || bus.busType}</span>
              </div>
              
              <div>
                <span className="font-medium text-gray-400 block text-xs uppercase tracking-wider mb-1">Số lượng ghế</span>
                <span className="font-semibold text-gray-800">{bus.seatCount} chỗ</span>
              </div>
              
              <div>
                <span className="font-medium text-gray-400 block text-xs uppercase tracking-wider mb-1">Ngày tạo</span>
                <span className="font-semibold text-gray-800">{bus.createdAt ? new Date(bus.createdAt).toLocaleString('vi-VN') : '---'}</span>
              </div>
            </div>
          </div>
          
          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              onClick={isAdmin ? () => setIsEditModalOpen(true) : undefined}
              disabled={!isAdmin}
              title={!isAdmin ? "Bạn không có quyền thực hiện chức năng này" : "Sửa thông tin xe"}
              className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold shadow-sm transition-all duration-200 border ${
                isAdmin 
                  ? 'bg-white hover:bg-gray-50 text-gray-700 border-gray-200 hover:shadow' 
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200'
              }`}
            >
              <Edit className="h-4 w-4" />
              Sửa
            </button>
            <button
              onClick={handleToggleStatus}
              disabled={!isAdmin || updatingStatus}
              className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold shadow-sm transition-all duration-200 border ${
                isAdmin && !updatingStatus
                  ? bus.active
                    ? 'bg-red-50 hover:bg-red-100 text-red-600 border-red-200 hover:shadow'
                    : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-600 border-emerald-200 hover:shadow'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200 shadow-none'
              }`}
              title={!isAdmin ? "Bạn không có quyền thực hiện chức năng này" : (bus.active ? "Vô hiệu hóa xe" : "Kích hoạt lại xe")}
            >
              <Power className="h-4 w-4" />
              {bus.active ? 'Vô hiệu hóa' : 'Kích hoạt lại'}
            </button>
          </div>
        </div>
      </div>

      {/* Seat Layout visualizer */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            Sơ đồ ghế
          </h2>
          <div className="flex items-center text-sm text-gray-500 gap-1.5 bg-white px-3 py-1.5 rounded-md border border-gray-200 shadow-sm">
            <Info className="h-4 w-4 text-primary" />
            <span>Sinh tự động bởi hệ thống dựa trên thông số {bus.seatCount} chỗ ({bus.busTypeLabel})</span>
          </div>
        </div>
        
        <div className="p-6">
          {seatsError ? (
            <div className="text-center p-8 bg-red-50 rounded-xl border border-dashed border-red-300">
              <p className="text-red-500 font-medium">{seatsError}</p>
            </div>
          ) : (
            <SeatLayoutVisualizer seats={seats} busType={bus.busType} isAdmin={isAdmin} onToggleSeat={handleToggleSeat} />
          )}
        </div>
      </div>

      <BusFormModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSubmit={handleEditSubmit}
        bus={bus}
      />
    </div>
  );
};

export default BusDetailPage;
