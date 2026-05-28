import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  CalendarDays, 
  MapPin, 
  Clock, 
  CreditCard,
  CheckCircle2,
  AlertCircle,
  Truck,
  IdCard,
  Users,
  Power
} from 'lucide-react';
import tripApi from '../../../api/tripApi';
import routeApi from '../../../api/routeApi';
import stationApi from '../../../api/stationApi';
import TripStatusBadge from './components/TripStatusBadge';
import TripSeatLayoutVisualizer from './components/TripSeatLayoutVisualizer';
import { useAuth } from '../../../context/AuthContext';
import MapPreview from '../../../components/map/MapPreview';
import OpenMapButton from '../../../components/map/OpenMapButton';

const formatDateTime = (isoString) => {
  if (!isoString) return '';
  const date = new Date(isoString);
  return date.toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};

// Define valid status transitions
const VALID_TRANSITIONS = {
  'SCHEDULED': ['BOARDING', 'CANCELLED'],
  'BOARDING': ['RUNNING', 'CANCELLED'],
  'RUNNING': ['COMPLETED'],
  'COMPLETED': [],
  'CANCELLED': []
};

// Define user friendly status labels for transitions
const STATUS_TRANSITION_LABELS = {
  'BOARDING': 'Chuyển BOARDING',
  'RUNNING': 'Chuyển RUNNING',
  'COMPLETED': 'Hoàn thành chuyến',
  'CANCELLED': 'Chuyển CANCELLED'
};

const TripDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.roles?.includes('ADMIN');

  const [trip, setTrip] = useState(null);
  const [seats, setSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [route, setRoute] = useState(null);
  const [pickupPoints, setPickupPoints] = useState([]);
  const [dropoffPoints, setDropoffPoints] = useState([]);

  useEffect(() => {
    fetchTripDetails();
  }, [id]);

  const fetchTripDetails = async () => {
    setLoading(true);
    try {
      const [tripRes, seatsRes] = await Promise.all([
        tripApi.getTripById(id),
        tripApi.getTripSeats(id)
      ]);
      setTrip(tripRes);
      // Assuming seatsRes is either the array itself or in content
      const seatsData = Array.isArray(seatsRes) ? seatsRes : (seatsRes.content || []);
      setSeats(seatsData);
      setError(null);

      // Fetch map coordinate details asynchronously
      if (tripRes && tripRes.routeId) {
        try {
          const routeRes = await routeApi.getRouteById(tripRes.routeId);
          setRoute(routeRes);
          if (routeRes.departureStationId && routeRes.arrivalStationId) {
            const [pickups, dropoffs] = await Promise.all([
              stationApi.getPickupPoints(routeRes.departureStationId),
              stationApi.getDropoffPoints(routeRes.arrivalStationId)
            ]);
            setPickupPoints(Array.isArray(pickups) ? pickups : []);
            setDropoffPoints(Array.isArray(dropoffs) ? dropoffs : []);
          }
        } catch (mapErr) {

        }
      }
    } catch (err) {

      setError(err.response?.data?.message || err.message || 'Tải chi tiết chuyến xe thất bại');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (newStatus) => {
    if (!isAdmin) return;
    if (!window.confirm(`Bạn có chắc muốn chuyển trạng thái chuyến xe thành ${newStatus}?`)) {
      return;
    }
    
    setIsUpdatingStatus(true);
    try {
      await tripApi.updateTripStatus(id, newStatus);
      await fetchTripDetails();
    } catch (err) {

      alert(err.message || err.data?.message || err.response?.data?.message || 'Đổi trạng thái thất bại');
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const handleToggleActive = async () => {
    if (!isAdmin) return;
    const actionText = trip.active ? 'tạm ngưng' : 'kích hoạt lại';
    if (!window.confirm(`Bạn có chắc muốn ${actionText} chuyến xe này?`)) {
      return;
    }
    
    try {
      await tripApi.updateTripActive(id, !trip.active);
      await fetchTripDetails();
    } catch (err) {

      alert(err.response?.data?.message || err.message || 'Đổi trạng thái thất bại');
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
        <p className="mt-4 text-gray-500 font-medium">Đang tải thông tin chuyến xe...</p>
      </div>
    );
  }

  if (error || !trip) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center max-w-lg mx-auto mt-10">
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-red-700 mb-2">Không thể tải chuyến xe</h3>
        <p className="text-red-600 mb-6">{error || 'Không tìm thấy dữ liệu.'}</p>
        <button
          onClick={() => navigate('/internal/admin/trips')}
          className="px-6 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
        >
          Quay lại danh sách
        </button>
      </div>
    );
  }

  const availableTransitions = VALID_TRANSITIONS[trip.status] || [];

  const tripMarkers = [];
  if (route) {
    // 1. Departure Station
    if (route.departureStationLatitude !== null && route.departureStationLongitude !== null) {
      tripMarkers.push({
        latitude: route.departureStationLatitude,
        longitude: route.departureStationLongitude,
        title: `Bến xe đi: ${route.departureStationName || 'Không rõ'}`,
        address: route.departureStationAddress || '',
        type: 'departure'
      });
    }

    // 2. Active Pickup Points
    pickupPoints.forEach(p => {
      if (p.active && p.latitude !== null && p.longitude !== null) {
        tripMarkers.push({
          latitude: p.latitude,
          longitude: p.longitude,
          title: `Điểm đón: ${p.name}`,
          address: p.address || '',
          type: 'pickup'
        });
      }
    });

    // 3. Active Dropoff Points
    dropoffPoints.forEach(d => {
      if (d.active && d.latitude !== null && d.longitude !== null) {
        tripMarkers.push({
          latitude: d.latitude,
          longitude: d.longitude,
          title: `Điểm trả: ${d.name}`,
          address: d.address || '',
          type: 'dropoff'
        });
      }
    });

    // 4. Arrival Station
    if (route.arrivalStationLatitude !== null && route.arrivalStationLongitude !== null) {
      tripMarkers.push({
        latitude: route.arrivalStationLatitude,
        longitude: route.arrivalStationLongitude,
        title: `Bến xe đến: ${route.arrivalStationName || 'Không rõ'}`,
        address: route.arrivalStationAddress || '',
        type: 'arrival'
      });
    }
  }

  const hasDepartureAndArrivalCoords = 
    route &&
    route.departureStationLatitude !== null &&
    route.departureStationLongitude !== null &&
    route.arrivalStationLatitude !== null &&
    route.arrivalStationLongitude !== null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/internal/admin/trips')}
            className="p-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-gray-600 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-900">
                Chi Tiết Chuyến Xe: <span className="text-primary">{trip.code}</span>
              </h1>
              <TripStatusBadge type="status" value={trip.status} />
              <TripStatusBadge type="active" value={trip.active} />
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          {availableTransitions.map(status => (
            <button
              key={status}
              onClick={() => handleUpdateStatus(status)}
              disabled={!isAdmin || isUpdatingStatus}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-all shadow-sm
                ${!isAdmin 
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                  : status === 'CANCELLED' 
                    ? 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100' 
                    : 'bg-primary text-white hover:bg-primary-dark'}
              `}
              title={!isAdmin ? "Bạn không có quyền thực hiện chức năng này" : `Chuyển trạng thái sang ${status}`}
            >
              {STATUS_TRANSITION_LABELS[status] || `Chuyển ${status}`}
            </button>
          ))}
          
          <button
            onClick={handleToggleActive}
            disabled={!isAdmin}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all shadow-sm ${
              !isAdmin
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : trip.active
                  ? 'bg-white border border-red-200 text-red-600 hover:bg-red-50'
                  : 'bg-emerald-600 text-white border border-emerald-600 hover:bg-emerald-700'
            }`}
            title={!isAdmin ? "Bạn không có quyền thực hiện chức năng này" : trip.active ? "Tạm ngưng" : "Kích hoạt"}
          >
            <Power className="w-4 h-4" />
            {trip.active ? 'Tạm ngưng' : 'Kích hoạt'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column: Info */}
        <div className="xl:col-span-1 space-y-6">
          {/* Main Info Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="border-b border-gray-100 bg-gray-50/50 p-4">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <CalendarDays className="w-5 h-5 text-primary" />
                Thông tin chuyến xe
              </h3>
            </div>
            <div className="p-5 space-y-5">
              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Tuyến đường</p>
                  <p className="font-semibold text-gray-900">{trip.routeName || 'Chưa có dữ liệu'}</p>
                  <p className="text-sm text-gray-500 mt-0.5">Mã tuyến: {trip.routeCode || 'N/A'}</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-lg shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="w-full">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Thời gian hành trình</p>
                  <div className="bg-gray-50 p-3 rounded-lg border border-gray-100 mt-2 space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600 font-medium">Khởi hành:</span>
                      <span className="font-bold text-emerald-700">{formatDateTime(trip.departureTime)}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600 font-medium">Dự kiến đến:</span>
                      <span className="font-bold text-blue-700">{formatDateTime(trip.estimatedArrivalTime)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-amber-50 text-amber-600 rounded-lg shrink-0">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Giá vé cơ bản</p>
                  <p className="text-lg font-bold text-orange-600">{formatPrice(trip.ticketPrice)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Resources Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="border-b border-gray-100 bg-gray-50/50 p-4">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <Truck className="w-5 h-5 text-primary" />
                Phương tiện & Nhân sự
              </h3>
            </div>
            <div className="p-5 space-y-5">
              <div className="flex gap-4 items-start">
                <div className="p-2 bg-gray-100 text-gray-600 rounded-lg shrink-0 mt-1">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Xe khách</p>
                  <p className="font-bold text-gray-900 text-lg">{trip.licensePlate || 'Chưa có dữ liệu'}</p>
                  <p className="text-sm text-gray-600 font-medium">{trip.busName || ''} - {trip.busCode || ''}</p>
                </div>
              </div>

              <div className="h-px w-full bg-gray-100"></div>

              <div className="flex gap-4 items-start">
                <div className="p-2 bg-gray-100 text-gray-600 rounded-lg shrink-0 mt-1">
                  <IdCard className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Tài xế</p>
                  <p className="font-bold text-gray-900">{trip.driverName || 'Chưa có dữ liệu'}</p>
                  <p className="text-sm text-gray-600">{trip.driverPhone || ''} - {trip.driverCode || ''}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Seat Stats Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="border-b border-gray-100 bg-gray-50/50 p-4">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Thống kê ghế
              </h3>
            </div>
            <div className="p-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                  <p className="text-xs text-gray-500 font-medium mb-1">Tổng số ghế</p>
                  <p className="text-xl font-bold text-gray-800">{Number(trip.totalSeats ?? 0)}</p>
                </div>
                <div className="bg-emerald-50 p-3 rounded-lg border border-emerald-100">
                  <p className="text-xs text-emerald-600 font-medium mb-1">Còn trống</p>
                  <p className="text-xl font-bold text-emerald-700">{Number(trip.availableSeats ?? 0)}</p>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                  <p className="text-xs text-blue-600 font-medium mb-1">Đã đặt / Đang giữ</p>
                  <p className="text-xl font-bold text-blue-700">{Number(trip.bookedSeats ?? 0)} / {Number(trip.holdingSeats ?? 0)}</p>
                </div>
                <div className="bg-gray-100 p-3 rounded-lg border border-gray-200">
                  <p className="text-xs text-gray-500 font-medium mb-1">Khóa</p>
                  <p className="text-xl font-bold text-gray-600">{Number(trip.blockedSeats ?? 0)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="border-b border-gray-100 bg-gray-50/50 p-4 flex items-center justify-between">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                Vị trí tuyến & Điểm đón trả
              </h3>
              {route && (
                <OpenMapButton 
                  markers={tripMarkers} 
                  disabled={!hasDepartureAndArrivalCoords}
                  text={hasDepartureAndArrivalCoords ? "Mở Google Maps" : "Chưa có tọa độ"}
                />
              )}
            </div>
            <div className="p-5 space-y-4">
              <MapPreview 
                markers={tripMarkers} 
                height="280px" 
                showPolyline={true}
              />
              
              {tripMarkers.length > 0 && (
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100 text-xs text-gray-500 font-medium space-y-1">
                  <span className="font-bold text-gray-700 block mb-1">Chú giải bản đồ:</span>
                  <div className="grid grid-cols-2 gap-2 mt-1">
                    <span className="flex items-center gap-1.5 text-primary font-semibold">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#00468B] inline-block"></span>
                      Bến đi
                    </span>
                    <span className="flex items-center gap-1.5 text-orange-650 font-semibold">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B00] inline-block"></span>
                      Bến đến
                    </span>
                    <span className="flex items-center gap-1.5 text-emerald-600 font-semibold">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] inline-block"></span>
                      Điểm đón
                    </span>
                    <span className="flex items-center gap-1.5 text-cyan-600 font-semibold">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#06B6D4] inline-block"></span>
                      Điểm trả
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Seat Map Visualizer */}
        <div className="xl:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden h-full">
            <div className="border-b border-gray-100 bg-gray-50/50 p-5 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  Sơ đồ ghế chuyến xe
                </h3>
                <p className="text-sm text-gray-500 mt-1">Sơ đồ và trạng thái ghế thời gian thực.</p>
              </div>
            </div>
            <div className="p-6 bg-gray-50/30">
              <TripSeatLayoutVisualizer seats={seats} busType={trip.bus?.busType} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripDetailPage;
