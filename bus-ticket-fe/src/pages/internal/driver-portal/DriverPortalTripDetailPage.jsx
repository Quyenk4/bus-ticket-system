import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  Clock, 
  Bus, 
  IdCard, 
  Users, 
  QrCode, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle,
  TrendingUp,
  XCircle,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import driverPortalApi from '../../../api/driverPortalApi';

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

const getTripStatusBadgeClass = (status) => {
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

const getTripStatusLabel = (status) => {
  switch (status) {
    case 'SCHEDULED': return 'Đã lên lịch';
    case 'BOARDING': return 'Đang đón khách';
    case 'RUNNING': return 'Đang chạy';
    case 'COMPLETED': return 'Hoàn thành';
    case 'CANCELLED': return 'Đã hủy';
    default: return status;
  }
};

const getTicketStatusBadgeClass = (status) => {
  switch (status) {
    case 'ISSUED':
      return 'bg-blue-50 text-blue-700 border border-blue-100';
    case 'CHECKED_IN':
      return 'bg-emerald-50 text-emerald-700 border border-emerald-100';
    case 'CANCELLED':
      return 'bg-gray-50 text-gray-500 border border-gray-100';
    default:
      return 'bg-gray-50 text-gray-700 border border-gray-200';
  }
};

const getTicketStatusLabel = (status) => {
  switch (status) {
    case 'ISSUED': return 'Chưa soát vé';
    case 'CHECKED_IN': return 'Đã check-in';
    case 'CANCELLED': return 'Đã hủy';
    default: return status;
  }
};

const DriverPortalTripDetailPage = () => {
  const { tripId } = useParams();
  const navigate = useNavigate();

  // Page States
  const [trip, setTrip] = useState(null);
  const [summary, setSummary] = useState(null);
  const [manifest, setManifest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Action states
  const [isActionLoading, setIsActionLoading] = useState(false);
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [remainingSeats, setRemainingSeats] = useState([]);

  useEffect(() => {
    fetchTripDetails();
  }, [tripId]);

  const fetchTripDetails = async () => {
    setLoading(true);
    setError('');
    try {
      const [tripRes, summaryRes, manifestRes] = await Promise.all([
        driverPortalApi.getTripDetail(tripId),
        driverPortalApi.getTripSummary(tripId),
        driverPortalApi.getPassengerManifest(tripId)
      ]);
      setTrip(tripRes);
      setSummary(summaryRes);
      setManifest(manifestRes);
    } catch (err) {

      setError(err.response?.data?.message || err.message || 'Tải dữ liệu điều hành thất bại');
    } finally {
      setLoading(false);
    }
  };

  const handleStartBoarding = async () => {
    if (!window.confirm('Xác nhận bắt đầu đón khách lên xe?')) return;
    
    setIsActionLoading(true);
    try {
      await driverPortalApi.startBoarding(tripId);
      await fetchTripDetails();
    } catch (err) {

      alert(err.response?.data?.message || err.message || 'Không thể bắt đầu đón khách');
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleStartRunning = async () => {
    if (!window.confirm('Xác nhận cho xe khởi hành di chuyển?')) return;
    
    setIsActionLoading(true);
    try {
      await driverPortalApi.startRunning(tripId);
      await fetchTripDetails();
    } catch (err) {

      alert(err.response?.data?.message || err.message || 'Không thể bắt đầu hành trình');
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleCompleteTrip = () => {
    if (summary && summary.notCheckedInCount > 0) {
      // Collect seats of passengers that haven't checked-in yet (status ISSUED)
      const uncheckedList = (manifest?.passengers || [])
        .filter(p => p.ticketStatus === 'ISSUED')
        .map(p => p.seatNumber);
      setRemainingSeats(uncheckedList);
      setShowWarningModal(true);
    } else {
      if (!window.confirm('Xác nhận hoàn thành chuyến xe an toàn?')) return;
      executeCompleteTrip();
    }
  };

  const executeCompleteTrip = async () => {
    setIsActionLoading(true);
    try {
      const res = await driverPortalApi.completeTrip(tripId);
      alert(res.message || 'Đã hoàn thành chuyến xe an toàn!');
      await fetchTripDetails();
    } catch (err) {

      alert(err.response?.data?.message || err.message || 'Không thể hoàn thành chuyến xe');
    } finally {
      setIsActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-500 font-medium text-sm">Đang tải dữ liệu điều hành...</p>
      </div>
    );
  }

  if (error || !trip || !summary || !manifest) {
    return (
      <div className="space-y-6">
        <button
          onClick={() => navigate('/internal/driver/trips')}
          className="flex items-center gap-1.5 text-gray-600 hover:text-primary font-semibold text-sm transition"
        >
          <ChevronLeft className="w-5 h-5" /> Quay lại danh sách
        </button>

        <div className="bg-red-50 border border-red-200 text-red-800 rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-3 max-w-md mx-auto">
          <XCircle className="w-12 h-12 text-red-600" />
          <h3 className="text-lg font-bold">Lỗi điều hành</h3>
          <p className="text-sm text-red-700">{error || 'Không tìm thấy thông tin điều hành chuyến xe.'}</p>
          <button
            onClick={fetchTripDetails}
            className="px-5 py-2 bg-white border border-red-200 rounded-xl text-sm font-semibold text-red-800 hover:bg-red-100 transition active:scale-[0.98]"
          >
            Tải lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20 md:pb-10 animate-fade-in max-w-7xl mx-auto">
      {/* Header and Back Link */}
      <div className="flex flex-col gap-2">
        <button
          onClick={() => navigate('/internal/driver/trips')}
          className="flex items-center gap-1 text-gray-500 hover:text-primary font-semibold text-sm transition w-fit"
        >
          <ChevronLeft className="w-4 h-4" /> Danh sách chuyến
        </button>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight flex flex-wrap items-center gap-2">
              <span>{trip.routeName}</span>
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${getTripStatusBadgeClass(trip.status)}`}>
                {getTripStatusLabel(trip.status)}
              </span>
            </h1>
            <p className="text-xs text-gray-400 font-mono mt-1 tracking-wider">Mã chuyến: {trip.tripCode}</p>
          </div>

          {/* Desktop operation buttons */}
          <div className="hidden md:flex items-center gap-3">
            {trip.canBoarding && (
              <button
                disabled={isActionLoading}
                onClick={handleStartBoarding}
                className="min-h-[44px] px-5 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white font-bold rounded-xl flex items-center gap-1.5 text-sm transition shadow-sm active:scale-[0.98]"
              >
                Bắt đầu boarding
              </button>
            )}
            {trip.canRunning && (
              <button
                disabled={isActionLoading}
                onClick={handleStartRunning}
                className="min-h-[44px] px-5 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white font-bold rounded-xl flex items-center gap-1.5 text-sm transition shadow-sm active:scale-[0.98]"
              >
                Bắt đầu chạy
              </button>
            )}
            {trip.canComplete && (
              <button
                disabled={isActionLoading}
                onClick={handleCompleteTrip}
                className="min-h-[44px] px-5 bg-gray-700 hover:bg-gray-800 disabled:opacity-50 text-white font-bold rounded-xl flex items-center gap-1.5 text-sm transition shadow-sm active:scale-[0.98]"
              >
                <CheckCircle2 className="w-4.5 h-4.5" />
                Hoàn thành chuyến
              </button>
            )}
            <button
              onClick={() => navigate('/internal/check-in')}
              className="min-h-[44px] px-5 bg-primary hover:bg-primary-dark text-white font-bold rounded-xl flex items-center gap-1.5 text-sm transition shadow-sm active:scale-[0.98]"
            >
              <QrCode className="w-4.5 h-4.5" />
              Soát vé nhanh
            </button>
          </div>
        </div>
      </div>

      {/* Overview Details & Summary Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Overview Details */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4">
          <h3 className="font-bold text-gray-800 text-base border-b border-gray-50 pb-2">Thông tin vận hành</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center py-1">
              <span className="text-gray-500">Giờ đi dự kiến:</span>
              <span className="font-semibold text-gray-800">{formatDateTime(trip.departureTime)}</span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-gray-500">Giờ đến dự kiến:</span>
              <span className="font-semibold text-gray-800">{formatDateTime(trip.estimatedArrivalTime)}</span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-gray-500">Xe vận hành:</span>
              <span className="font-medium text-gray-800">{trip.busName}</span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-gray-500">Biển kiểm soát:</span>
              <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded font-mono text-xs font-bold">{trip.licensePlate}</span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-gray-500">Tài xế phân công:</span>
              <span className="font-semibold text-primary">{trip.driverName}</span>
            </div>
          </div>
        </div>

        {/* Right Side: Summary Cards Grid */}
        <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-4">
          {/* Card 1: Total confirm passengers */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col justify-between">
            <span className="text-xs font-semibold text-gray-400">Tổng khách đặt</span>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-2xl font-bold text-gray-900">{summary.bookedSeatsCount}</span>
              <span className="text-xs text-gray-400 font-medium">/ {trip.totalSeats} ghế</span>
            </div>
          </div>

          {/* Card 2: Checked In passengers */}
          <div className="bg-emerald-50/50 rounded-2xl p-4 border border-emerald-100/60 shadow-sm flex flex-col justify-between">
            <span className="text-xs font-semibold text-emerald-600">Đã soát vé</span>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-2xl font-bold text-emerald-700">{summary.checkedInCount}</span>
              <span className="text-xs text-emerald-500 font-medium">khách</span>
            </div>
          </div>

          {/* Card 3: Not Checked-in */}
          <div className="bg-blue-50/50 rounded-2xl p-4 border border-blue-100/60 shadow-sm flex flex-col justify-between">
            <span className="text-xs font-semibold text-blue-600">Chưa soát vé</span>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-2xl font-bold text-blue-700">{summary.notCheckedInCount}</span>
              <span className="text-xs text-blue-500 font-medium">khách</span>
            </div>
          </div>

          {/* Card 4: Cancelled */}
          <div className="bg-red-50/50 rounded-2xl p-4 border border-red-100/60 shadow-sm flex flex-col justify-between">
            <span className="text-xs font-semibold text-red-600">Vé đã hủy</span>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-2xl font-bold text-red-700">{summary.cancelledTicketCount}</span>
              <span className="text-xs text-red-500 font-medium">vé</span>
            </div>
          </div>

          {/* Card 5: Occupancy Rate */}
          <div className="bg-primary/5 rounded-2xl p-4 border border-primary/10 shadow-sm flex flex-col justify-between col-span-2 md:col-span-1">
            <span className="text-xs font-semibold text-primary">Tỷ lệ lấp đầy</span>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-2xl font-bold text-primary-dark">{Math.round(summary.occupancyRate)}%</span>
              <span className="text-xs text-primary font-medium">lượng ghế</span>
            </div>
          </div>
        </div>
      </div>

      {/* Manifest Section */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-3">
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <Users className="w-5 h-5 text-gray-400" />
            Danh sách soát vé hành khách (Manifest)
          </h2>
          <span className="text-xs text-gray-400 font-medium">
            Sắp xếp theo thứ tự ghế ngồi vật lý trên xe
          </span>
        </div>

        {/* Desktop Manifest Table */}
        <div className="hidden md:block bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto max-h-[500px]">
            <table className="w-full text-left text-sm border-collapse">
              <thead className="bg-gray-50/70 border-b border-gray-100 sticky top-0 backdrop-blur z-10">
                <tr>
                  <th className="px-6 py-4 font-bold text-gray-700 text-xs uppercase tracking-wider w-20">Ghế</th>
                  <th className="px-6 py-4 font-bold text-gray-700 text-xs uppercase tracking-wider">Hành khách</th>
                  <th className="px-6 py-4 font-bold text-gray-700 text-xs uppercase tracking-wider w-36">Số điện thoại</th>
                  <th className="px-6 py-4 font-bold text-gray-700 text-xs uppercase tracking-wider w-44">Mã vé</th>
                  <th className="px-6 py-4 font-bold text-gray-700 text-xs uppercase tracking-wider w-36">Trạng thái</th>
                  <th className="px-6 py-4 font-bold text-gray-700 text-xs uppercase tracking-wider w-40">Soát vé lúc</th>
                  <th className="px-6 py-4 font-bold text-gray-700 text-xs uppercase tracking-wider w-28 text-center">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {manifest.passengers.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-10 text-gray-500 font-medium">
                      Chưa có vé được phát hành cho chuyến xe này.
                    </td>
                  </tr>
                ) : (
                  manifest.passengers.map(p => (
                    <tr key={p.ticketId} className="hover:bg-gray-50/40 transition">
                      <td className="px-6 py-4 font-mono font-bold text-gray-800 text-base">{p.seatNumber}</td>
                      <td className="px-6 py-4 font-semibold text-gray-900">{p.passengerName}</td>
                      <td className="px-6 py-4 text-gray-600 font-mono text-xs">{p.passengerPhone || 'N/A'}</td>
                      <td className="px-6 py-4 text-gray-400 font-mono text-xs select-all">{p.ticketCode}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${getTicketStatusBadgeClass(p.ticketStatus)}`}>
                          {getTicketStatusLabel(p.ticketStatus)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs text-gray-500 font-mono">
                        {p.checkedInAt ? formatDateTime(p.checkedInAt) : '-'}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {p.ticketStatus === 'ISSUED' ? (
                          <button
                            onClick={() => navigate(`/internal/check-in?ticketCode=${p.ticketCode}`)}
                            className="min-h-[32px] px-3 bg-primary text-white font-bold text-xs rounded-lg hover:bg-primary-dark shadow transition duration-200 active:scale-[0.98]"
                          >
                            Soát vé
                          </button>
                        ) : p.ticketStatus === 'CHECKED_IN' ? (
                          <span className="text-emerald-600 font-bold text-xs flex items-center justify-center gap-0.5">
                            Đã check-in
                          </span>
                        ) : (
                          <span className="text-gray-400 font-semibold text-xs flex items-center justify-center gap-0.5">
                            Đã hủy
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Manifest Cards list */}
        <div className="block md:hidden space-y-4">
          {manifest.passengers.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 border border-gray-100 text-center text-gray-500 font-medium">
              Chưa có vé được phát hành cho chuyến xe này.
            </div>
          ) : (
            manifest.passengers.map(p => (
              <div 
                key={p.ticketId} 
                className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="bg-gray-100 text-gray-800 font-mono font-black text-lg px-2.5 py-0.5 rounded-lg border border-gray-200 shrink-0">
                      {p.seatNumber}
                    </span>
                    <span className="font-bold text-gray-900 text-sm truncate">{p.passengerName}</span>
                  </div>
                  <div className="text-xs text-gray-500 font-mono flex flex-wrap gap-x-2">
                    <span>{p.passengerPhone}</span>
                    <span className="text-gray-300">|</span>
                    <span>{p.ticketCode}</span>
                  </div>
                  <div className="flex items-center gap-1.5 pt-1">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${getTicketStatusBadgeClass(p.ticketStatus)}`}>
                      {getTicketStatusLabel(p.ticketStatus)}
                    </span>
                    {p.checkedInAt && (
                      <span className="text-[10px] text-gray-400 font-mono">
                        {formatDateTime(p.checkedInAt)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="shrink-0">
                  {p.ticketStatus === 'ISSUED' ? (
                    <button
                      onClick={() => navigate(`/internal/check-in?ticketCode=${p.ticketCode}`)}
                      className="min-h-[40px] px-4 bg-primary text-white font-bold text-xs rounded-xl hover:bg-primary-dark shadow transition duration-200 active:scale-[0.98]"
                    >
                      Soát vé
                    </button>
                  ) : p.ticketStatus === 'CHECKED_IN' ? (
                    <span className="bg-emerald-50 border border-emerald-100 text-emerald-700 font-bold text-xs px-2.5 py-1.5 rounded-lg">
                      Đã soát
                    </span>
                  ) : (
                    <span className="bg-gray-50 border border-gray-100 text-gray-400 font-semibold text-xs px-2.5 py-1.5 rounded-lg">
                      Đã hủy
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Sticky Bottom Action Bar for Mobile driver */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur border-t border-gray-100 flex gap-4 md:hidden z-40 shadow-xl">
        {trip.canBoarding && (
          <button
            disabled={isActionLoading}
            onClick={handleStartBoarding}
            className="flex-1 min-h-[48px] bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white font-bold rounded-xl flex items-center justify-center gap-1 text-sm shadow transition active:scale-[0.98]"
          >
            Boarding
          </button>
        )}
        {trip.canRunning && (
          <button
            disabled={isActionLoading}
            onClick={handleStartRunning}
            className="flex-1 min-h-[48px] bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white font-bold rounded-xl flex items-center justify-center gap-1 text-sm shadow transition active:scale-[0.98]"
          >
            Khởi hành
          </button>
        )}
        {trip.canComplete && (
          <button
            disabled={isActionLoading}
            onClick={handleCompleteTrip}
            className="flex-1 min-h-[48px] bg-gray-700 hover:bg-gray-800 disabled:opacity-50 text-white font-bold rounded-xl flex items-center justify-center gap-1 text-sm shadow transition active:scale-[0.98]"
          >
            Hoàn thành
          </button>
        )}
        <button
          onClick={() => navigate('/internal/check-in')}
          className="flex-1 min-h-[48px] bg-primary hover:bg-primary-dark text-white font-bold rounded-xl flex items-center justify-center gap-1 text-sm shadow transition active:scale-[0.98]"
        >
          <QrCode className="w-4 h-4" />
          Soát vé
        </button>
      </div>

      {/* COMPLETED WARNING MODAL */}
      {showWarningModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl animate-scale-up border border-gray-100">
            <div className="flex items-center gap-3 text-amber-600">
              <AlertCircle className="w-6 h-6 shrink-0" />
              <h3 className="text-lg font-bold text-gray-900">Cảnh báo soát vé chưa xong</h3>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Chuyến xe hiện vẫn còn <span className="font-bold text-amber-600">{summary.notCheckedInCount}</span> hành khách chưa thực hiện soát vé.
            </p>
            
            {/* Remaining Seat Numbers */}
            {remainingSeats.length > 0 && (
              <div className="bg-amber-50/50 rounded-xl p-3 border border-amber-100/60 max-h-[120px] overflow-y-auto">
                <span className="text-xs font-bold text-amber-800">Danh sách ghế chưa check-in:</span>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {remainingSeats.map(seat => (
                    <span key={seat} className="bg-white border border-amber-200 text-amber-700 text-xs px-2.5 py-0.5 rounded font-mono font-black">
                      {seat}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            <p className="text-xs text-gray-400">
              Hoàn thành chuyến xe sẽ đóng lại toàn bộ tiến trình soát vé của chuyến đi này. Bạn có chắc chắn muốn tiếp tục?
            </p>
            
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowWarningModal(false)}
                className="flex-1 min-h-[44px] bg-gray-100 text-gray-700 font-semibold rounded-xl text-sm hover:bg-gray-200 transition active:scale-[0.98]"
              >
                Quay lại
              </button>
              <button
                disabled={isActionLoading}
                onClick={async () => {
                  setShowWarningModal(false);
                  await executeCompleteTrip();
                }}
                className="flex-1 min-h-[44px] bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-sm transition active:scale-[0.98]"
              >
                Vẫn hoàn thành
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DriverPortalTripDetailPage;
