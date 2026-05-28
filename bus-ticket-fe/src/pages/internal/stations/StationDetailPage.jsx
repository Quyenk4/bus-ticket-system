import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ChevronRight, 
  MapPin, 
  ArrowLeft,
  Navigation,
  MapPinOff,
  ClipboardList
} from 'lucide-react';
import stationApi from '../../../api/stationApi';
import PickupPointTable from './components/PickupPointTable';
import DropoffPointTable from './components/DropoffPointTable';
import PointFormModal from './components/PointFormModal';
import StatusBadge from './components/StatusBadge';
import { useAuth } from '../../../context/AuthContext';
import MapPreview from '../../../components/map/MapPreview';
import OpenMapButton from '../../../components/map/OpenMapButton';

const StationDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.roles?.includes('ADMIN');

  // Station State
  const [station, setStation] = useState(null);
  const [loadingStation, setLoadingStation] = useState(true);
  const [stationError, setStationError] = useState(null);

  // Tabs State: 'pickup' | 'dropoff'
  const [activeTab, setActiveTab] = useState('pickup');

  // Points States
  const [pickupPoints, setPickupPoints] = useState([]);
  const [dropoffPoints, setDropoffPoints] = useState([]);
  const [loadingPoints, setLoadingPoints] = useState(true);

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPoint, setSelectedPoint] = useState(null);

  // Fetch Station Details
  const fetchStationDetails = async () => {
    setLoadingStation(true);
    setStationError(null);
    try {
      const response = await stationApi.getStationById(id);
      if (response && response.id) {
        setStation(response);
      } else {
        setStationError('Không thể lấy thông tin bến xe: Dữ liệu không hợp lệ');
      }
    } catch (err) {

      setStationError(err.message || 'Có lỗi xảy ra khi kết nối máy chủ');
    } finally {
      setLoadingStation(false);
    }
  };

  // Fetch Pickup and Dropoff points
  const fetchPoints = async () => {
    setLoadingPoints(true);
    try {
      const [pickupRes, dropoffRes] = await Promise.all([
        stationApi.getPickupPoints(id),
        stationApi.getDropoffPoints(id)
      ]);

      setPickupPoints(Array.isArray(pickupRes) ? pickupRes : []);
      setDropoffPoints(Array.isArray(dropoffRes) ? dropoffRes : []);
    } catch (err) {

    } finally {
      setLoadingPoints(false);
    }
  };

  useEffect(() => {
    fetchStationDetails();
    fetchPoints();
  }, [id]);

  // Modal triggers
  const handleOpenAddPointModal = () => {
    setSelectedPoint(null);
    setIsModalOpen(true);
  };

  const handleOpenEditPointModal = (point) => {
    setSelectedPoint(point);
    setIsModalOpen(true);
  };

  // Submit Point Form
  const handleSavePoint = async (data) => {
    if (selectedPoint) {
      // Edit
      if (activeTab === 'pickup') {
        await stationApi.updatePickupPoint(selectedPoint.id, data);
      } else {
        await stationApi.updateDropoffPoint(selectedPoint.id, data);
      }
    } else {
      // Add
      if (activeTab === 'pickup') {
        await stationApi.createPickupPoint(id, data);
      } else {
        await stationApi.createDropoffPoint(id, data);
      }
    }
    // Reload points
    fetchPoints();
  };

  // Toggle Point Active Status
  const handleTogglePointStatus = async (point) => {
    const pointTypeLabel = activeTab === 'pickup' ? 'điểm đón' : 'điểm trả';
    const actionText = point.active ? 'vô hiệu hóa' : 'kích hoạt lại';
    if (!window.confirm(`Bạn có chắc muốn ${actionText} ${pointTypeLabel} này không?`)) {
      return;
    }
    try {
      const nextStatus = point.active ? 'INACTIVE' : 'ACTIVE';
      if (activeTab === 'pickup') {
        await stationApi.updatePickupPointStatus(point.id, nextStatus);
        setPickupPoints(prev => 
          prev.map(p => p.id === point.id ? { ...p, active: !p.active } : p)
        );
      } else {
        await stationApi.updateDropoffPointStatus(point.id, nextStatus);
        setDropoffPoints(prev => 
          prev.map(p => p.id === point.id ? { ...p, active: !p.active } : p)
        );
      }
    } catch (err) {

      alert(err.message || 'Có lỗi xảy ra khi đổi trạng thái');
    }
  };

  // Toggle Station Active Status
  const handleToggleStationStatus = async () => {
    const actionText = station.active ? 'vô hiệu hóa' : 'kích hoạt lại';
    if (!window.confirm(`Bạn có chắc muốn ${actionText} bến xe này không?`)) {
      return;
    }
    try {
      const nextStatus = station.active ? 'INACTIVE' : 'ACTIVE';
      await stationApi.updateStationStatus(station.id, nextStatus);
      setStation(prev => ({ ...prev, active: !prev.active }));
    } catch (err) {

      alert(err.message || 'Có lỗi xảy ra khi đổi trạng thái');
    }
  };

  if (loadingStation) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-gray-500 font-medium">Đang tải thông tin chi tiết bến xe...</p>
      </div>
    );
  }

  if (stationError || !station) {
    return (
      <div className="p-8 text-center bg-white rounded-xl border border-gray-200 shadow-sm space-y-4">
        <MapPinOff className="w-12 h-12 text-red-500 mx-auto" />
        <h2 className="text-xl font-bold text-gray-800">Không tìm thấy bến xe</h2>
        <p className="text-gray-500">{stationError || 'Bến xe không tồn tại hoặc đã bị gỡ bỏ.'}</p>
        <button
          onClick={() => navigate('/internal/admin/stations')}
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại danh sách</span>
        </button>
      </div>
    );
  }

  const mapMarkers = [];
  if (station && station.latitude !== null && station.longitude !== null) {
    mapMarkers.push({
      latitude: station.latitude,
      longitude: station.longitude,
      title: `${station.name} (Bến Xe chính)`,
      address: station.address,
      type: 'default'
    });
  }
  pickupPoints.forEach(p => {
    if (p.active && p.latitude !== null && p.longitude !== null) {
      mapMarkers.push({
        latitude: p.latitude,
        longitude: p.longitude,
        title: `${p.name} (Điểm Đón)`,
        address: p.address,
        type: 'pickup'
      });
    }
  });
  dropoffPoints.forEach(p => {
    if (p.active && p.latitude !== null && p.longitude !== null) {
      mapMarkers.push({
        latitude: p.latitude,
        longitude: p.longitude,
        title: `${p.name} (Điểm Trả)`,
        address: p.address,
        type: 'dropoff'
      });
    }
  });

  return (
    <div className="space-y-6">
      {/* Breadcrumb & Navigation */}
      <div className="flex flex-col gap-2">
        <nav className="flex items-center gap-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
          <Link to="/internal" className="hover:text-primary transition-colors">Tổng Quan</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/internal/admin/stations" className="hover:text-primary transition-colors">Bến Xe</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-700">{station.name}</span>
        </nav>

        <button
          onClick={() => navigate('/internal/admin/stations')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-primary transition-colors self-start"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại danh sách bến xe</span>
        </button>
      </div>

      {/* Station Information Card */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 relative overflow-hidden">
        {/* Header decoration bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary to-secondary"></div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mt-2">
          {/* Station Details */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono bg-primary-light text-primary font-extrabold text-xs px-2.5 py-1 rounded border border-primary/10">
                {station.code}
              </span>
              <h2 className="text-2xl font-bold text-gray-900">{station.name}</h2>
              <StatusBadge active={station.active} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-sm text-gray-600">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-gray-400 block text-xs uppercase tracking-wider">Địa chỉ</span>
                  <span className="font-semibold text-gray-800">{station.address}</span>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Navigation className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-gray-400 block text-xs uppercase tracking-wider">Tọa độ</span>
                  <span className="font-semibold text-gray-800">
                    {station.latitude !== null && station.longitude !== null
                      ? `${station.latitude}, ${station.longitude}`
                      : 'Chưa cập nhật tọa độ'}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2 md:col-span-2 mt-1">
                <ClipboardList className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-gray-400 block text-xs uppercase tracking-wider">Tỉnh / Thành phố</span>
                  <span className="font-semibold text-gray-800">{station.province}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action button for changing status */}
          <div className="flex shrink-0">
            <button
              onClick={handleToggleStationStatus}
              disabled={!isAdmin}
              className={`px-5 py-2.5 rounded-xl font-semibold shadow-md transition-all duration-200 whitespace-nowrap ${
                isAdmin
                  ? station.active
                    ? 'bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 hover:shadow-lg'
                    : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-600 border border-emerald-200 hover:shadow-lg'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200 shadow-none'
              }`}
              title={!isAdmin ? "Bạn không có quyền thực hiện chức năng này" : (station.active ? "Vô hiệu hóa bến xe" : "Kích hoạt lại bến xe")}
            >
              {station.active ? 'Vô hiệu hóa bến xe' : 'Kích hoạt lại bến xe'}
            </button>
          </div>
        </div>
      </div>

      {/* 2-Column Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Column (span 2 on lg): Points list tabs */}
        <div className="lg:col-span-2">
          {/* Tabs navigation */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="border-b border-gray-200 bg-gray-50/50 flex">
              <button
                onClick={() => setActiveTab('pickup')}
                className={`flex-1 py-4 text-center font-bold text-sm border-b-2 transition-all duration-200 uppercase tracking-wider ${
                  activeTab === 'pickup'
                    ? 'border-primary text-primary bg-white shadow-sm'
                    : 'border-transparent text-gray-400 hover:text-gray-600 hover:bg-gray-100/50'
                }`}
              >
                Điểm Đón ({pickupPoints.length})
              </button>
              <button
                onClick={() => setActiveTab('dropoff')}
                className={`flex-1 py-4 text-center font-bold text-sm border-b-2 transition-all duration-200 uppercase tracking-wider ${
                  activeTab === 'dropoff'
                    ? 'border-primary text-primary bg-white shadow-sm'
                    : 'border-transparent text-gray-400 hover:text-gray-600 hover:bg-gray-100/50'
                }`}
              >
                Điểm Trả ({dropoffPoints.length})
              </button>
            </div>

            {/* Tab Contents */}
            <div className="p-6">
              {activeTab === 'pickup' ? (
                <PickupPointTable
                  points={pickupPoints}
                  onAdd={handleOpenAddPointModal}
                  onEdit={handleOpenEditPointModal}
                  onToggleStatus={handleTogglePointStatus}
                  loading={loadingPoints}
                />
              ) : (
                <DropoffPointTable
                  points={dropoffPoints}
                  onAdd={handleOpenAddPointModal}
                  onEdit={handleOpenEditPointModal}
                  onToggleStatus={handleTogglePointStatus}
                  loading={loadingPoints}
                />
              )}
            </div>
          </div>
        </div>

        {/* Right Column (span 1 on lg): Map card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 space-y-4">
            <div className="border-b border-gray-100 pb-3 space-y-1">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Vị Trí Bản Đồ</h3>
                <OpenMapButton markers={mapMarkers} />
              </div>
              <p className="text-[11px] font-semibold text-gray-400 leading-normal">
                Bản đồ chỉ dùng để xem vị trí. Tọa độ điểm đón/trả được nhập trong form.
              </p>
            </div>

            {/* Map Preview */}
            <MapPreview
              markers={mapMarkers}
              height="280px"
            />

            {/* Stop points pins summary (Optional overview on map) */}
            {station.latitude !== null && station.longitude !== null && (
              <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-150 text-xs text-gray-500 font-medium space-y-1">
                <span className="font-bold text-gray-700 block mb-1">Ghi chú bản đồ:</span>
                <span className="block">• Ghim màu Xanh Dương đại diện cho Bến Xe chính.</span>
                <span className="block">• Ghim màu Xanh Lá đại diện cho Điểm Đón.</span>
                <span className="block">• Ghim màu Xanh Lam đại diện cho Điểm Trả.</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Reusable Point Form Modal */}
      <PointFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSavePoint}
        point={selectedPoint}
        type={activeTab}
      />
    </div>
  );
};

export default StationDetailPage;
