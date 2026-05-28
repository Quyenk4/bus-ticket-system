import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  CalendarDays, 
  MapPin, 
  Clock, 
  Bus, 
  Users, 
  ArrowRight,
  AlertCircle,
  TrendingUp
} from 'lucide-react';
import driverPortalApi from '../../../api/driverPortalApi';
import { useAuth } from '../../../context/AuthContext';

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

const getStatusBadgeClass = (status) => {
  switch (status) {
    case 'SCHEDULED':
      return 'bg-blue-50 text-blue-700 border border-blue-200';
    case 'BOARDING':
      return 'bg-amber-50 text-amber-700 border border-amber-200';
    case 'RUNNING':
      return 'bg-emerald-50 text-emerald-700 border border-emerald-200';
    case 'COMPLETED':
      return 'bg-gray-100 text-gray-700 border border-gray-200';
    case 'CANCELLED':
      return 'bg-red-50 text-red-700 border border-red-200';
    default:
      return 'bg-gray-50 text-gray-700 border border-gray-200';
  }
};

const getStatusLabel = (status) => {
  switch (status) {
    case 'SCHEDULED': return 'Đã lên lịch';
    case 'BOARDING': return 'Đang đón khách';
    case 'RUNNING': return 'Đang chạy';
    case 'COMPLETED': return 'Hoàn thành';
    case 'CANCELLED': return 'Đã hủy';
    default: return status;
  }
};

const TripCardSkeleton = () => (
  <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4 animate-pulse">
    <div className="flex justify-between items-start">
      <div className="h-6 w-48 bg-gray-200 rounded-md"></div>
      <div className="h-6 w-24 bg-gray-200 rounded-full"></div>
    </div>
    <div className="space-y-2">
      <div className="h-4 w-32 bg-gray-200 rounded-md"></div>
      <div className="h-4 w-40 bg-gray-200 rounded-md"></div>
    </div>
    <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
      <div className="h-4 w-28 bg-gray-200 rounded-md"></div>
      <div className="h-9 w-24 bg-gray-200 rounded-lg"></div>
    </div>
  </div>
);

const DriverPortalTripsPage = () => {
  const navigate = useNavigate();
  const { isDriver } = useAuth();
  const [todayTrips, setTodayTrips] = useState([]);
  const [upcomingTrips, setUpcomingTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    setLoading(true);
    setError('');
    try {
      const [todayRes, upcomingRes] = await Promise.all([
        driverPortalApi.getTodayTrips(),
        driverPortalApi.getUpcomingTrips()
      ]);
      setTodayTrips(Array.isArray(todayRes) ? todayRes : (todayRes.data || []));
      setUpcomingTrips(Array.isArray(upcomingRes) ? upcomingRes : (upcomingRes.data || []));
    } catch (err) {

      setError(err.response?.data?.message || err.message || 'Tải danh sách chuyến xe thất bại');
    } finally {
      setLoading(false);
    }
  };

  const pageTitle = isDriver ? 'Chuyến của tôi' : 'Điều hành chuyến xe';

  return (
    <div className="space-y-8 pb-10">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
            <CalendarDays className="w-8 h-8 text-primary" />
            {pageTitle}
          </h1>
          <p className="text-gray-500 mt-1 text-sm md:text-base">
            {isDriver 
              ? 'Xem và cập nhật các chuyến xe được phân công điều hành' 
              : 'Giám sát và kiểm soát hoạt động điều hành các chuyến xe thời gian thực'
            }
          </p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 rounded-xl p-4 flex items-start gap-3 shadow-sm">
          <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0 text-red-600" />
          <div>
            <h4 className="font-semibold">Lỗi tải dữ liệu</h4>
            <p className="text-sm mt-0.5">{error}</p>
          </div>
        </div>
      )}

      {/* Today's Trips */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
          <h2 className="text-lg font-bold text-gray-800">Chuyến hôm nay</h2>
          <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full text-xs font-semibold">
            {loading ? '...' : todayTrips.length}
          </span>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <TripCardSkeleton />
            <TripCardSkeleton />
          </div>
        ) : todayTrips.length === 0 ? (
          <div className="bg-white/60 backdrop-blur border border-gray-100 rounded-2xl p-10 text-center text-gray-500 shadow-sm">
            <Bus className="w-12 h-12 mx-auto text-gray-300 stroke-[1.5]" />
            <p className="mt-3 font-medium text-sm md:text-base">Hôm nay chưa có chuyến xe được phân công</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {todayTrips.map(trip => (
              <DriverTripCard key={trip.tripId} trip={trip} navigate={navigate} />
            ))}
          </div>
        )}
      </section>

      {/* Upcoming Trips */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
          <h2 className="text-lg font-bold text-gray-800">Chuyến sắp tới</h2>
          <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs font-semibold">
            {loading ? '...' : upcomingTrips.length}
          </span>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <TripCardSkeleton />
          </div>
        ) : upcomingTrips.length === 0 ? (
          <div className="bg-white/60 backdrop-blur border border-gray-100 rounded-2xl p-10 text-center text-gray-500 shadow-sm">
            <Bus className="w-12 h-12 mx-auto text-gray-300 stroke-[1.5]" />
            <p className="mt-3 font-medium text-sm md:text-base">Chưa có chuyến xe sắp tới</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingTrips.map(trip => (
              <DriverTripCard key={trip.tripId} trip={trip} navigate={navigate} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

const DriverTripCard = ({ trip, navigate }) => {
  const occupancyPercentage = Math.round(trip.occupancyRate);
  
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200/80 transition-all duration-300 flex flex-col justify-between overflow-hidden group">
      {/* Route & Status */}
      <div className="p-6 space-y-4 flex-1">
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-bold text-gray-900 leading-snug text-base md:text-lg group-hover:text-primary transition-colors">
            {trip.routeName}
          </h3>
          <span className={`px-2.5 py-1 rounded-full text-xs font-bold whitespace-nowrap shrink-0 ${getStatusBadgeClass(trip.status)}`}>
            {getStatusLabel(trip.status)}
          </span>
        </div>

        {/* Dynamic details grid */}
        <div className="grid grid-cols-1 gap-2 text-xs md:text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gray-400 shrink-0" />
            <span className="font-semibold text-gray-800">
              {formatDateTime(trip.departureTime)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Bus className="w-4 h-4 text-gray-400 shrink-0" />
            <span>{trip.busName} </span>
            <span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded font-mono text-[10px] font-bold">
              {trip.licensePlate}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-gray-400 shrink-0" />
            <span>Đã soát: </span>
            <span className="font-bold text-gray-800">
              {trip.checkedInCount}/{trip.bookedSeats} vé
            </span>
          </div>
        </div>

        {/* Occupancy Indicator */}
        <div className="pt-2 space-y-1">
          <div className="flex justify-between text-xs font-medium">
            <span className="text-gray-500">Tỷ lệ lấp đầy</span>
            <span className="text-gray-800 font-semibold">{occupancyPercentage}%</span>
          </div>
          <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${
                occupancyPercentage > 80 ? 'bg-emerald-500' :
                occupancyPercentage > 50 ? 'bg-primary' : 'bg-blue-400'
              }`}
              style={{ width: `${Math.min(occupancyPercentage, 100)}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Button footer */}
      <div className="px-6 py-4 bg-gray-50/80 border-t border-gray-50 flex items-center justify-between">
        <span className="text-[11px] text-gray-400 font-mono tracking-wider">
          {trip.tripCode}
        </span>
        <button
          onClick={() => navigate(`/internal/driver/trips/${trip.tripId}`)}
          className="min-h-[40px] px-4 bg-white border border-gray-200 text-gray-700 hover:text-white hover:bg-primary hover:border-primary font-semibold text-xs md:text-sm rounded-lg flex items-center gap-1.5 transition-all shadow-sm active:scale-[0.98]"
        >
          Chi tiết
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default DriverPortalTripsPage;
