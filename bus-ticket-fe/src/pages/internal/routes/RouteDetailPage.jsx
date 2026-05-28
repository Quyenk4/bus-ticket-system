import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  GitFork, 
  MapPin, 
  Clock, 
  Milestone, 
  Edit, 
  ToggleLeft, 
  ToggleRight, 
  Calendar,
  Building,
  Navigation,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import routeApi from '../../../api/routeApi';
import stationApi from '../../../api/stationApi';
import StatusBadge from './components/StatusBadge';
import RouteFormModal from './components/RouteFormModal';
import { useAuth } from '../../../context/AuthContext';
import MapPreview from '../../../components/map/MapPreview';

const RouteDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.roles?.includes('ADMIN');

  const [route, setRoute] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pickupPoints, setPickupPoints] = useState([]);
  const [dropoffPoints, setDropoffPoints] = useState([]);

  // Edit Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchRouteDetail = async () => {
    setLoading(true);
    try {
      const data = await routeApi.getRouteById(id);
      if (data) {
        setRoute(data);
        setError(null);
        
        // Fetch active pickup and dropoff points
        try {
          const [pickups, dropoffs] = await Promise.all([
            stationApi.getPickupPoints(data.departureStationId),
            stationApi.getDropoffPoints(data.arrivalStationId)
          ]);
          setPickupPoints(Array.isArray(pickups) ? pickups.filter(p => p.active) : []);
          setDropoffPoints(Array.isArray(dropoffs) ? dropoffs.filter(p => p.active) : []);
        } catch (err) {
          setPickupPoints([]);
          setDropoffPoints([]);
        }
      } else {
        setError('Không tìm thấy thông tin tuyến đường');
      }
    } catch (err) {

      setError(err.message || 'Có lỗi xảy ra khi tải dữ liệu chi tiết');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchRouteDetail();
    }
  }, [id]);

  // Format Duration into Hours and Minutes in Vietnamese
  const formatDuration = (minutes) => {
    if (!minutes) return '0 phút';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours} giờ ${mins > 0 ? `${mins} phút` : ''}`;
    }
    return `${mins} phút`;
  };

  // Toggle status handler
  const handleToggleStatus = async () => {
    if (!route) return;
    const actionText = route.active ? 'vô hiệu hóa' : 'kích hoạt lại';
    if (!window.confirm(`Bạn có chắc muốn ${actionText} tuyến đường này không?`)) {
      return;
    }

    try {
      await routeApi.updateRouteStatus(route.id, !route.active);
      await fetchRouteDetail(); // reload details
    } catch (err) {

      alert(err.message || 'Đổi trạng thái tuyến đường thất bại');
    }
  };

  const handleEditSubmit = async (data) => {
    try {
      await routeApi.updateRoute(route.id, data);
      await fetchRouteDetail(); // reload details
      setIsModalOpen(false);
    } catch (err) {

      throw err; // throw back to modal for handling
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-3">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-sm font-medium text-gray-500">Đang tải chi tiết tuyến đường...</p>
      </div>
    );
  }

  if (error || !route) {
    return (
      <div className="max-w-2xl mx-auto mt-8 p-6 bg-red-50 border border-red-200 rounded-2xl text-center space-y-4">
        <XCircle className="w-12 h-12 text-red-500 mx-auto animate-bounce" />
        <h2 className="text-xl font-bold text-red-800">Đã xảy ra lỗi</h2>
        <p className="text-sm text-red-600 font-medium">{error || 'Tuyến đường không tồn tại hoặc đã bị xóa.'}</p>
        <button
          onClick={() => navigate('/internal/admin/routes')}
          className="inline-flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-900 text-white rounded-xl text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Quay lại danh sách
        </button>
      </div>
    );
  }

  const routeMarkers = [];
  if (route) {
    // 1. Departure Station
    if (route.departureStationLatitude !== null && route.departureStationLongitude !== null) {
      routeMarkers.push({
        latitude: route.departureStationLatitude,
        longitude: route.departureStationLongitude,
        title: `Bến Khởi Hành: ${route.departureStationName || 'Không rõ'}`,
        address: route.departureStationAddress || '',
        type: 'departure'
      });
    }

    // 2. Departure Station Pickup Points
    pickupPoints.forEach(p => {
      if (p.latitude !== null && p.longitude !== null) {
        routeMarkers.push({
          latitude: p.latitude,
          longitude: p.longitude,
          title: `Điểm Đón: ${p.name}`,
          address: p.address || '',
          type: 'pickup'
        });
      }
    });

    // 3. Arrival Station Dropoff Points
    dropoffPoints.forEach(p => {
      if (p.latitude !== null && p.longitude !== null) {
        routeMarkers.push({
          latitude: p.latitude,
          longitude: p.longitude,
          title: `Điểm Trả: ${p.name}`,
          address: p.address || '',
          type: 'dropoff'
        });
      }
    });

    // 4. Arrival Station
    if (route.arrivalStationLatitude !== null && route.arrivalStationLongitude !== null) {
      routeMarkers.push({
        latitude: route.arrivalStationLatitude,
        longitude: route.arrivalStationLongitude,
        title: `Bến Kết Thúc: ${route.arrivalStationName || 'Không rõ'}`,
        address: route.arrivalStationAddress || '',
        type: 'arrival'
      });
    }
  }

  return (
    <div className="space-y-6">
      {/* Navigation Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/internal/admin/routes')}
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Quay lại danh sách tuyến đường
        </button>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsModalOpen(true)}
            disabled={!isAdmin}
            className={`inline-flex items-center gap-2 px-4 py-2 border rounded-xl text-sm font-semibold transition-all duration-200 ${
              isAdmin
                ? 'border-gray-300 hover:bg-gray-50 text-gray-700 shadow-sm'
                : 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
            title={!isAdmin ? "Bạn không có quyền thực hiện chức năng này" : "Chỉnh sửa thông tin tuyến đường"}
          >
            <Edit className="w-4 h-4" />
            <span>Chỉnh sửa</span>
          </button>

          <button
            onClick={handleToggleStatus}
            disabled={!isAdmin}
            className={`inline-flex items-center gap-2 px-4 py-2 border rounded-xl text-sm font-semibold transition-all duration-200 ${
              !isAdmin
                ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                : route.active
                  ? 'border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700'
                  : 'border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700'
            }`}
            title={!isAdmin ? "Bạn không có quyền thực hiện chức năng này" : route.active ? "Vô hiệu hóa tuyến đường" : "Kích hoạt tuyến đường"}
          >
            {route.active ? (
              <>
                <ToggleLeft className="w-5 h-5 text-rose-600" />
                <span>Vô hiệu hóa</span>
              </>
            ) : (
              <>
                <ToggleRight className="w-5 h-5 text-emerald-600" />
                <span>Kích hoạt lại</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Hero Header Section */}
      <div className="bg-gradient-to-r from-primary to-primary-dark p-6 md:p-8 rounded-2xl text-white shadow-md relative overflow-hidden">
        {/* Decorative background shape */}
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 rounded-full bg-white/5 pointer-events-none"></div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="bg-white/20 text-white font-bold text-xs uppercase px-2.5 py-1 rounded-md tracking-wider">
                MÃ: {route.code}
              </span>
              <StatusBadge active={route.active} />
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              {route.name}
            </h1>
            <p className="text-white/80 text-sm flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              <span>Tạo ngày: {route.createdAt ? new Date(route.createdAt).toLocaleDateString('vi-VN') : 'Không rõ'}</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-4 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/15">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                <Milestone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-white/60 block font-medium">Khoảng cách</span>
                <span className="text-base font-bold">{route.distanceKm} km</span>
              </div>
            </div>

            <div className="w-px bg-white/15 self-stretch"></div>

            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-white/60 block font-medium">Thời gian dự kiến</span>
                <span className="text-base font-bold">{formatDuration(route.estimatedDurationMinutes)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2-Column Gorgeous Layout (Departure Station vs. Arrival Station) */}
      <div className="grid grid-cols-1 lg:grid-cols-11 gap-6 items-stretch">
        
        {/* Column Left: Departure Station */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <Navigation className="w-4 h-4 rotate-45" />
                </div>
                <h3 className="font-bold text-gray-800">Bến Xe Khởi Hành</h3>
              </div>
              <span className="text-xs font-bold text-primary bg-primary-light px-2.5 py-1 rounded-full">
                BẾN ĐI
              </span>
            </div>

            <div className="mt-5 space-y-4">
              <div className="space-y-1">
                <span className="text-xs text-gray-400 font-medium block">Tên bến xe</span>
                <span className="text-base font-bold text-gray-900">{route.departureStationName || 'Không rõ'}</span>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-gray-400 font-medium block">Mã bến xe</span>
                <span className="text-sm font-semibold font-mono text-gray-700 bg-gray-50 px-2 py-0.5 rounded border border-gray-100 inline-block">
                  {route.departureStationCode || 'Chưa có mã'}
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-gray-400 font-medium block">Tỉnh / Thành phố</span>
                <span className="text-sm font-medium text-gray-800 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-primary" />
                  {route.departureStationProvince || 'Không rõ'}
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-gray-400 font-medium block">Địa chỉ</span>
                <span className="text-sm font-medium text-gray-750">
                  {route.departureStationAddress || 'Không rõ'}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-gray-50">
            <button
              onClick={() => navigate(`/internal/admin/stations/${route.departureStationId}`)}
              className="text-xs font-bold text-primary hover:text-primary-dark transition-colors flex items-center gap-1"
            >
              <Building className="w-3.5 h-3.5" />
              Xem chi tiết bến khởi hành
            </button>
          </div>
        </div>

        {/* Dynamic Divider Arrow */}
        <div className="lg:col-span-1 flex flex-row lg:flex-col items-center justify-center gap-2 self-center py-4 lg:py-0">
          <div className="h-px w-12 lg:h-12 lg:w-px bg-gray-300"></div>
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary animate-pulse">
            <GitFork className="w-4 h-4 rotate-90 lg:rotate-0" />
          </div>
          <div className="h-px w-12 lg:h-12 lg:w-px bg-gray-300"></div>
        </div>

        {/* Column Right: Arrival Station */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-600">
                  <Navigation className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-gray-800">Bến Xe Kết Thúc</h3>
              </div>
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                BẾN ĐẾN
              </span>
            </div>

            <div className="mt-5 space-y-4">
              <div className="space-y-1">
                <span className="text-xs text-gray-400 font-medium block">Tên bến xe</span>
                <span className="text-base font-bold text-gray-900">{route.arrivalStationName || 'Không rõ'}</span>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-gray-400 font-medium block">Mã bến xe</span>
                <span className="text-sm font-semibold font-mono text-gray-700 bg-gray-50 px-2 py-0.5 rounded border border-gray-100 inline-block">
                  {route.arrivalStationCode || 'Chưa có mã'}
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-gray-400 font-medium block">Tỉnh / Thành phố</span>
                <span className="text-sm font-medium text-gray-800 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-amber-600" />
                  {route.arrivalStationProvince || 'Không rõ'}
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-gray-400 font-medium block">Địa chỉ</span>
                <span className="text-sm font-medium text-gray-750">
                  {route.arrivalStationAddress || 'Không rõ'}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-gray-50">
            <button
              onClick={() => navigate(`/internal/admin/stations/${route.arrivalStationId}`)}
              className="text-xs font-bold text-amber-700 hover:text-amber-800 transition-colors flex items-center gap-1"
            >
              <Building className="w-3.5 h-3.5" />
              Xem chi tiết bến kết thúc
            </button>
          </div>
        </div>

      </div>

      {/* Bản đồ tuyến đường */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <Navigation className="w-4 h-4 rotate-45" />
            </div>
            <h3 className="font-bold text-gray-800">Bản đồ tuyến đường</h3>
          </div>
          {routeMarkers.length > 0 && (
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold">
              <span className="flex items-center gap-1.5 text-primary">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00468B] inline-block"></span>
                Bến đi (Xanh Dương)
              </span>
              {pickupPoints.length > 0 && (
                <span className="flex items-center gap-1.5 text-emerald-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] inline-block"></span>
                  Điểm đón (Xanh Lá)
                </span>
              )}
              {dropoffPoints.length > 0 && (
                <span className="flex items-center gap-1.5 text-cyan-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#06B6D4] inline-block"></span>
                  Điểm trả (Xanh Lam)
                </span>
              )}
              <span className="flex items-center gap-1.5 text-amber-600">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B00] inline-block"></span>
                Bến đến (Cam)
              </span>
            </div>
          )}
        </div>

        <MapPreview 
          markers={routeMarkers} 
          height="320px" 
          showPolyline={true}
        />
      </div>

      {/* Edit Form Modal Integration */}
      {isModalOpen && (
        <RouteFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleEditSubmit}
          route={route}
        />
      )}
    </div>
  );
};

export default RouteDetailPage;
