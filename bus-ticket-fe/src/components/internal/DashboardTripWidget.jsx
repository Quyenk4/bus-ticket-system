import React, { useState, useEffect } from 'react';
import { CalendarDays, AlertCircle, RefreshCw, Bus, Clock } from 'lucide-react';
import tripApi from '../../api/tripApi';
import { formatDateTime } from '../../utils/formatters';

const DashboardTripWidget = () => {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchLiveTrips = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch all trips for today or general list, then filter
      const response = await tripApi.getAllTrips({ page: 0, size: 50 });
      
      // Filter out COMPLETED and CANCELLED, keep SCHEDULED, BOARDING, RUNNING
      const activeStatuses = ['SCHEDULED', 'BOARDING', 'RUNNING'];
      const filtered = (response?.content || [])
        .filter(trip => activeStatuses.includes(trip.status))
        .sort((a, b) => new Date(a.departureTime) - new Date(b.departureTime));

      setTrips(filtered);
    } catch (err) {

      setError("Không thể tải danh sách chuyến xe hoạt động");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveTrips();
  }, []);

  const getStatusStyle = (status) => {
    switch (status) {
      case 'RUNNING':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'BOARDING':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'SCHEDULED':
      default:
        return 'bg-blue-50 text-blue-700 border-blue-200';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'RUNNING':
        return 'Đang chạy';
      case 'BOARDING':
        return 'Đang đón khách';
      case 'SCHEDULED':
      default:
        return 'Chờ khởi hành';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 flex flex-col h-[400px]">
      <div className="flex items-center justify-between pb-4 border-b border-gray-100 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-50 text-primary flex items-center justify-center">
            <Bus className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-gray-800 text-sm">Chuyến xe hoạt động hôm nay</h3>
            <p className="text-[10px] text-gray-400 font-medium">Danh sách giám sát thời gian thực</p>
          </div>
        </div>
        <button 
          onClick={fetchLiveTrips}
          disabled={loading}
          className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
          title="Tải lại dữ liệu"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto mt-4 custom-scrollbar">
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="flex gap-4 p-3 border border-gray-100 rounded-xl animate-pulse">
                <div className="w-12 h-10 bg-gray-100 rounded-lg"></div>
                <div className="flex-1 space-y-2 py-0.5">
                  <div className="h-4 bg-gray-100 rounded w-2/3"></div>
                  <div className="h-3 bg-gray-100 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-4">
            <AlertCircle className="w-8 h-8 text-rose-500 mb-2" />
            <p className="text-sm font-medium text-gray-500">{error}</p>
            <button 
              onClick={fetchLiveTrips}
              className="mt-3 text-xs font-bold text-primary hover:underline"
            >
              Thử lại
            </button>
          </div>
        ) : trips.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-4 select-none">
            <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 mb-3">
              <CalendarDays className="w-6 h-6" />
            </div>
            <p className="text-sm font-semibold text-gray-700">Chưa có chuyến xe hoạt động hôm nay</p>
            <p className="text-xs text-gray-400 mt-1 max-w-xs">
              Tất cả các chuyến đã hoàn thành, bị hủy hoặc chưa được lên lịch chạy.
            </p>
          </div>
        ) : (
          <div className="space-y-3 pr-1">
            {trips.map((trip) => (
              <div 
                key={trip.id} 
                className="flex items-center justify-between p-3.5 border border-gray-100 hover:border-gray-200 rounded-xl hover:shadow-sm transition-all duration-200 group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  {/* Time Badge */}
                  <div className="flex flex-col items-center justify-center px-2.5 py-1.5 bg-gray-50 rounded-lg text-center flex-shrink-0">
                    <Clock className="w-3.5 h-3.5 text-gray-400 mb-0.5" />
                    <span className="text-xs font-bold text-gray-700">
                      {new Date(trip.departureTime).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  
                  {/* Route & Vehicle details */}
                  <div className="min-w-0">
                    <h4 className="font-bold text-gray-800 text-xs sm:text-sm group-hover:text-primary transition-colors truncate">
                      {trip.routeName || trip.route?.name || 'Tuyến chưa đặt tên'}
                    </h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-gray-100 text-gray-500">
                        {trip.licensePlate || trip.bus?.licensePlate || 'Chưa phân xe'}
                      </span>
                      <span className="text-[10px] font-medium text-gray-400 truncate">
                        Tài xế: {trip.driverName || trip.driver?.fullName || 'Chưa phân tài'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Status Badge */}
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border uppercase tracking-wider flex-shrink-0 ${getStatusStyle(trip.status)}`}>
                  {trip.statusLabel || getStatusLabel(trip.status)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardTripWidget;
