import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Armchair,
  CheckCircle2,
  CreditCard,
  Loader2,
  Lock,
  Mail,
  Phone,
  User,
  MapPin,
  Clock3,
  Bus,
  Info,
  Map,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';

const formatTime = (dateStr) => {
  if (!dateStr) return '--:--';
  return new Date(dateStr).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
};
const formatDate = (dateStr) => {
  if (!dateStr) return '--/--/----';
  return new Date(dateStr).toLocaleDateString('vi-VN');
};
import customerBookingApi from '../../api/customerBookingApi';
import { useAuth } from '../../context/AuthContext';
import MapPreview from '../../components/map/MapPreview';
import OpenMapButton from '../../components/map/OpenMapButton';

const BLOCKED_STATUSES = new Set(['BOOKED', 'HOLDING', 'HELD', 'BLOCKED', 'LOCKED']);

const formatCurrency = (amount) => {
  const value = Number(amount) || 0;
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
};

const getSeatKey = (seat) => `${seat?.floorNo || 1}-${seat?.rowIndex || 0}-${seat?.columnIndex || 0}-${seat?.id}`;

const isSeatAvailable = (seat) => {
  const status = String(seat?.status || '').toUpperCase();
  return Boolean(seat?.available) && status === 'AVAILABLE' && !BLOCKED_STATUSES.has(status);
};

const buildFloorMap = (seats) => {
  const safeSeats = Array.isArray(seats) ? seats : [];
  return safeSeats.reduce((acc, seat) => {
    const floorNo = seat?.floorNo || 1;
    if (!acc[floorNo]) acc[floorNo] = [];
    acc[floorNo].push(seat);
    return acc;
  }, {});
};

const SeatButton = ({ seat, selected, onToggle }) => {
  const available = isSeatAvailable(seat);
  const status = String(seat?.status || '').toUpperCase();

  return (
    <button
      type="button"
      onClick={() => available && onToggle(seat)}
      disabled={!available}
      title={`${seat?.seatNumber || 'Seat'} - ${status || 'UNKNOWN'}`}
      className={`flex h-14 min-w-0 flex-col items-center justify-center rounded-2xl border text-xs font-black transition-all ${
        selected
          ? 'border-[#C96B3B] bg-[#C96B3B] text-white shadow-lg shadow-[#C96B3B]/25'
          : available
          ? 'border-blue-100 bg-white text-[#0A2E6D] shadow-sm hover:-translate-y-0.5 hover:border-[#0A2E6D] hover:bg-blue-50'
          : 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400'
      }`}
    >
      {available ? <Armchair className="mb-0.5 h-4 w-4" /> : <Lock className="mb-0.5 h-4 w-4" />}
      <span className="max-w-full truncate px-1">{seat?.seatNumber || '--'}</span>
    </button>
  );
};

const CustomerSeatSelectionPage = () => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading: authLoading, isAuthenticated, isCustomer } = useAuth();

  const [seats, setSeats] = useState([]);
  const [selectedSeatIds, setSelectedSeatIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
  });
  const [selectedPickup, setSelectedPickup] = useState('');
  const [selectedDropoff, setSelectedDropoff] = useState('');
  const [backendPickupPoints, setBackendPickupPoints] = useState([]);
  const [backendDropoffPoints, setBackendDropoffPoints] = useState([]);

  useEffect(() => {
    if (!authLoading && (!isAuthenticated || !isCustomer)) {
      const returnUrl = encodeURIComponent(`${location.pathname}${location.search}`);
      navigate(`/login?returnUrl=${returnUrl}`, { replace: true });
    }
  }, [authLoading, isAuthenticated, isCustomer, location.pathname, location.search, navigate]);

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        customerName: prev.customerName || user.fullName || '',
        customerPhone: prev.customerPhone || user.phone || '',
        customerEmail: prev.customerEmail || user.email || '',
      }));
    }
  }, [user]);

  useEffect(() => {
    if (authLoading || !isAuthenticated || !isCustomer || !tripId) return;

    let mounted = true;
    const loadSeats = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await customerBookingApi.getTripSeats(tripId);
        if (response && response.seats) {
          if (mounted) {
            setSeats(Array.isArray(response.seats) ? response.seats : []);
            setBackendPickupPoints(Array.isArray(response.pickupPoints) ? response.pickupPoints : []);
            setBackendDropoffPoints(Array.isArray(response.dropoffPoints) ? response.dropoffPoints : []);
          }
        } else {
          const seatData = Array.isArray(response) ? response : [];
          if (mounted) {
            setSeats(seatData);
            setBackendPickupPoints([]);
            setBackendDropoffPoints([]);
          }
        }
      } catch (err) {
        const message = err?.message || 'Không thể tải sơ đồ ghế. Vui lòng thử lại.';
        if (mounted) {
          setSeats([]);
          setBackendPickupPoints([]);
          setBackendDropoffPoints([]);
          setError(message);
          toast.error(message);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadSeats();
    return () => {
      mounted = false;
    };
  }, [authLoading, isAuthenticated, isCustomer, tripId]);

  const selectedSeats = useMemo(() => {
    const safeSeats = Array.isArray(seats) ? seats : [];
    return safeSeats.filter((seat) => selectedSeatIds.includes(seat?.id));
  }, [seats, selectedSeatIds]);

  const totalPrice = useMemo(
    () => selectedSeats.reduce((sum, seat) => sum + (Number(seat?.price) || 0), 0),
    [selectedSeats]
  );

  const floorMap = useMemo(() => buildFloorMap(seats), [seats]);
  const floorNumbers = useMemo(
    () => Object.keys(floorMap).map(Number).sort((a, b) => a - b),
    [floorMap]
  );
  const maxColumn = useMemo(() => {
    const cols = seats.map((s) => Number(s.columnIndex)).filter(Number.isFinite);
    return cols.length > 0 ? Math.max(...cols) : 1;
  }, [seats]);
  const trip = location.state?.trip;

  const customerMapMarkers = useMemo(() => {
    const markers = [];
    
    const pickup = backendPickupPoints.find(p => p.id === selectedPickup);
    if (pickup && pickup.latitude !== undefined && pickup.longitude !== undefined) {
      markers.push({
        latitude: pickup.latitude,
        longitude: pickup.longitude,
        title: `Điểm Đón: ${pickup.name}`,
        address: pickup.address || '',
        type: 'pickup'
      });
    }

    const dropoff = backendDropoffPoints.find(d => d.id === selectedDropoff);
    if (dropoff && dropoff.latitude !== undefined && dropoff.longitude !== undefined) {
      markers.push({
        latitude: dropoff.latitude,
        longitude: dropoff.longitude,
        title: `Điểm Trả: ${dropoff.name}`,
        address: dropoff.address || '',
        type: 'dropoff'
      });
    }

    return markers;
  }, [backendPickupPoints, backendDropoffPoints, selectedPickup, selectedDropoff]);

  useEffect(() => {
    if (backendPickupPoints.length > 0 && !selectedPickup) {
      setSelectedPickup(backendPickupPoints[0].id);
    }
    if (backendDropoffPoints.length > 0 && !selectedDropoff) {
      setSelectedDropoff(backendDropoffPoints[0].id);
    }
  }, [backendPickupPoints, backendDropoffPoints, selectedPickup, selectedDropoff]);

  const toggleSeat = (seat) => {
    if (!isSeatAvailable(seat)) {
      toast.error('Ghế này không còn khả dụng.');
      return;
    }
    setSelectedSeatIds((prev) =>
      prev.includes(seat.id) ? prev.filter((id) => id !== seat.id) : [...prev, seat.id]
    );
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (selectedSeatIds.length === 0) return 'Vui lòng chọn ít nhất một ghế.';
    if (!formData.customerName.trim()) return 'Vui lòng nhập họ tên hành khách.';
    if (!formData.customerPhone.trim()) return 'Vui lòng nhập số điện thoại.';
    if (!/^(0|\+84)[35789][0-9]{8}$/.test(formData.customerPhone.trim())) {
      return 'Số điện thoại không hợp lệ.';
    }
    if (formData.customerEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.customerEmail.trim())) {
      return 'Email không hợp lệ.';
    }
    return '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      toast.error(validationError);
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const booking = await customerBookingApi.createBooking({
        tripId,
        tripSeatIds: selectedSeatIds,
        customerName: formData.customerName.trim(),
        customerPhone: formData.customerPhone.trim(),
        customerEmail: formData.customerEmail.trim(),
      });

      if (!booking?.id) {
        throw new Error('Tạo booking thất bại. Vui lòng thử lại.');
      }

      toast.success('Đã giữ ghế. Đang chuyển sang VNPay...');
      const payment = await customerBookingApi.createVnpayPayment({ bookingId: booking.id });

      if (payment?.paymentUrl) {
        window.location.href = payment.paymentUrl;
        return;
      }

      throw new Error('Không nhận được đường dẫn thanh toán VNPay.');
    } catch (err) {
      const message = err?.message || 'Không thể hoàn tất đặt vé. Vui lòng thử lại.';
      setError(message);
      if (message.toLowerCase().includes('ghế') || message.toLowerCase().includes('seat') || message.toLowerCase().includes('ghe')) {
        toast.error('Ghế vừa chọn không còn khả dụng. Vui lòng chọn ghế khác.');
      } else if (message.toLowerCase().includes('payment') || message.toLowerCase().includes('vnpay')) {
        toast.error('Tạo thanh toán thất bại. Vui lòng thử lại.');
      } else {
        toast.error(message);
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading || (!isAuthenticated && !authLoading)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F5F7FB] px-4 py-6 md:py-8">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/customer/search"
          className="mb-5 inline-flex items-center gap-2 text-sm font-black text-[#0A2E6D] transition-colors hover:text-[#082653]"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay lại danh sách chuyến
        </Link>

        <div className="mb-6 overflow-hidden rounded-[28px] border border-blue-100 bg-white shadow-xl shadow-blue-900/5">
          <div className="bg-[#0A2E6D] px-5 py-7 text-white md:px-8 relative">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#1349A6]/40 via-[#0A2E6D]/0 to-transparent pointer-events-none" />
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#FFD700]">Chọn ghế</p>
                <h1 className="text-2xl font-black md:text-4xl">Chọn vị trí ngồi của bạn</h1>
                <p className="mt-2 max-w-2xl text-sm font-medium text-blue-100/80">
                  Chọn ghế còn trống, điền thông tin hành khách và tiếp tục thanh toán qua VNPay.
                </p>
              </div>
              {trip && (
                <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm border border-white/10 shrink-0 min-w-[280px]">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-blue-200">Tài xế</span>
                      <span className="text-sm font-bold text-white">{trip.driverName || (seats.length > 0 && seats[0].driverName) || "Đang cập nhật"}</span>
                    </div>
                    <div className="flex items-center justify-between border-t border-white/10 pt-3">
                      <span className="text-xs font-medium text-blue-200">Biển số xe</span>
                      <span className="text-sm font-bold text-[#FFD700]">{trip.licensePlate || (seats.length > 0 && seats[0].licensePlate) || "Đang cập nhật"}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-5 flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm font-bold text-red-700">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          <div className="flex flex-col space-y-6">
            {/* Trip Info Card */}
            {trip && (
              <section className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-[#0A2E6D]">
                  <Bus className="h-5 w-5 text-[#C96B3B]" />
                  Thông tin chuyến đi
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-3 rounded-xl bg-[#F5F7FB] p-4">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-slate-500">Tuyến đường</span>
                      <span className="text-sm font-bold text-[#0A2E6D]">{trip.departureStationName} → {trip.arrivalStationName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-slate-500">Khởi hành</span>
                      <span className="text-sm font-bold text-[#0A2E6D]">{formatTime(trip.departureTime)} - {formatDate(trip.departureTime)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-slate-500">Dự kiến đến</span>
                      <span className="text-sm font-bold text-[#0A2E6D]">{formatTime(trip.estimatedArrivalTime)} - {formatDate(trip.estimatedArrivalTime)}</span>
                    </div>
                  </div>
                  <div className="space-y-3 rounded-xl bg-[#F5F7FB] p-4">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-slate-500">Loại xe</span>
                      <span className="text-sm font-bold text-[#0A2E6D]">{trip.busName || trip.busType}</span>
                    </div>
                    {(trip.licensePlate || (seats.length > 0 && seats[0].licensePlate)) && (
                      <div className="flex justify-between">
                        <span className="text-sm font-medium text-slate-500">Biển số</span>
                        <span className="text-sm font-bold text-[#0A2E6D]">{trip.licensePlate || seats[0].licensePlate}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-slate-500">Giá vé</span>
                      <span className="text-sm font-bold text-[#C96B3B]">{formatCurrency(trip.ticketPrice)}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#0A2E6D]" />
                  <p className="text-sm font-medium text-blue-900">
                    <span className="font-bold">Lưu ý:</span> Vui lòng có mặt tại điểm đón trước 15 phút để làm thủ tục lên xe.
                  </p>
                </div>
              </section>
            )}

            {/* Seat Map Section */}
            <section className="min-w-0 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm md:p-6 overflow-hidden">
            <div className="mb-5 flex flex-wrap items-center justify-center gap-4 text-xs font-bold text-slate-500">
              <span className="inline-flex items-center gap-2">
                <span className="h-4 w-4 rounded-md border border-blue-100 bg-white" />
                Còn trống
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-4 w-4 rounded-md bg-[#C96B3B]" />
                Đang chọn
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-4 w-4 rounded-md bg-slate-200" />
                Không khả dụng
              </span>
            </div>

            {loading ? (
              <div className="grid animate-pulse grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-8">
                {Array.from({ length: 32 }).map((_, index) => (
                  <div key={index} className="h-14 rounded-2xl bg-slate-100" />
                ))}
              </div>
            ) : floorNumbers.length > 0 ? (
              <div className="flex flex-col lg:flex-row gap-8 justify-center items-start overflow-x-auto custom-scrollbar pb-4">
                {floorNumbers.map((floorNo) => {
                  const floorSeats = Array.isArray(floorMap[floorNo]) ? floorMap[floorNo] : [];
                  const rows = [...new Set(floorSeats.map(s => s.rowIndex))].sort((a, b) => a - b);
                  
                  return (
                    <div key={floorNo} className="flex-1 w-full max-w-md bg-[#F5F7FB] p-5 rounded-2xl border border-blue-50 shrink-0">
                      <div className="mb-6 flex items-center justify-between border-b border-blue-100 pb-4">
                        <h2 className="text-lg font-black text-[#0A2E6D]">{floorNumbers.length > 1 ? `Tầng ${floorNo}` : 'Sơ đồ ghế'}</h2>
                        <span className="text-xs font-bold text-slate-500">{floorSeats.length} ghế</span>
                      </div>
                      
                      {/* Bus Front */}
                      <div className="w-full flex justify-center mb-8">
                        <div className="w-3/4 h-12 border-2 border-slate-300 border-b-0 rounded-t-[3rem] flex items-center justify-center bg-white relative overflow-hidden">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest relative z-10">
                            Phía trước
                          </span>
                        </div>
                      </div>

                      <div className="flex justify-center w-full">
                        <div 
                          className="grid gap-3 sm:gap-4" 
                          style={{ 
                            gridTemplateColumns: `repeat(${maxColumn}, minmax(0, 1fr))`
                          }}
                        >
                          {rows.map(rowIdx => {
                            return Array.from({ length: maxColumn }, (_, colIdx) => {
                              const colNum = colIdx + 1;
                              const seat = floorSeats.find(s => s.rowIndex === rowIdx && s.columnIndex === colNum);
                              
                              if (!seat) {
                                return <div key={`empty-${rowIdx}-${colNum}`} className="w-12 h-12 sm:w-14 sm:h-14" />;
                              }
                              
                              return (
                                <div key={getSeatKey(seat)} className="w-12 sm:w-14">
                                  <SeatButton
                                    seat={seat}
                                    selected={selectedSeatIds.includes(seat?.id)}
                                    onToggle={toggleSeat}
                                  />
                                </div>
                              );
                            });
                          })}
                        </div>
                      </div>

                      {/* Bus Back */}
                      <div className="w-full flex justify-center mt-8 pt-4">
                        <div className="w-full h-8 border-t-2 border-slate-200 flex items-center justify-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
                          Phía sau
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-2xl bg-slate-50 p-10 text-center">
                <p className="font-bold text-slate-500">Chưa có sơ đồ ghế cho chuyến này.</p>
              </div>
            )}
          </section>

          {/* Pickup / Dropoff */}
          {trip && (
            <section className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm space-y-6">
              <div className="grid gap-8 md:grid-cols-2">
                {/* Pickup */}
                <div>
                  <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-[#0A2E6D]">
                    <MapPin className="h-5 w-5 text-[#C96B3B]" />
                    Điểm đón
                  </h2>
                  <div className="space-y-3">
                    {backendPickupPoints.map((point) => (
                      <label
                        key={point.id}
                        className={`flex cursor-pointer gap-3 rounded-xl border p-4 transition-all ${
                          selectedPickup === point.id
                            ? 'border-[#0A2E6D] bg-blue-50/50 shadow-sm'
                            : 'border-slate-200 hover:border-[#0A2E6D]/50 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex h-5 items-center">
                          <input
                            type="radio"
                            name="pickupPoint"
                            value={point.id}
                            checked={selectedPickup === point.id}
                            onChange={(e) => setSelectedPickup(e.target.value)}
                            className="h-4 w-4 border-slate-300 text-[#0A2E6D] focus:ring-[#0A2E6D]"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-[#0A2E6D]">{formatTime(trip?.departureTime)}</span>
                            <span className="text-sm font-bold text-slate-800">• {point.name}</span>
                          </div>
                          <p className="mt-1 text-xs font-medium text-slate-500">{point.address}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Dropoff */}
                <div>
                  <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-[#0A2E6D]">
                    <MapPin className="h-5 w-5 text-[#C96B3B]" />
                    Điểm trả
                  </h2>
                  <div className="space-y-3">
                    {backendDropoffPoints.map((point) => (
                      <label
                        key={point.id}
                        className={`flex cursor-pointer gap-3 rounded-xl border p-4 transition-all ${
                          selectedDropoff === point.id
                            ? 'border-[#0A2E6D] bg-blue-50/50 shadow-sm'
                            : 'border-slate-200 hover:border-[#0A2E6D]/50 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex h-5 items-center">
                          <input
                            type="radio"
                            name="dropoffPoint"
                            value={point.id}
                            checked={selectedDropoff === point.id}
                            onChange={(e) => setSelectedDropoff(e.target.value)}
                            className="h-4 w-4 border-slate-300 text-[#0A2E6D] focus:ring-[#0A2E6D]"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-[#0A2E6D]">{formatTime(trip?.estimatedArrivalTime)}</span>
                            <span className="text-sm font-bold text-slate-800">• {point.name}</span>
                          </div>
                          <p className="mt-1 text-xs font-medium text-slate-500">{point.address}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Live Route Map Preview */}
              <div className="border-t border-gray-100 pt-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Bản đồ lộ trình đón / trả</h3>
                    <p className="text-[11px] font-semibold text-gray-400 mt-1">
                      Bản đồ tự động kết nối và phóng to điểm đón/trả bạn đã chọn ở trên.
                    </p>
                  </div>
                  <OpenMapButton markers={customerMapMarkers} />
                </div>

                <MapPreview 
                  markers={customerMapMarkers} 
                  height="260px" 
                  showPolyline={true}
                />
              </div>
            </section>
          )}
          </div>

          <aside className="min-w-0 space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-[#0A2E6D]">
                <CheckCircle2 className="h-5 w-5 text-[#C96B3B]" />
                Ghế đã chọn
              </h2>
              {selectedSeats.length > 0 ? (
                <div className="space-y-3">
                  {selectedSeats.map((seat) => (
                    <div key={seat.id} className="flex items-center justify-between rounded-xl bg-[#F5F7FB] px-4 py-3">
                      <span className="font-bold text-[#0A2E6D]">{seat.seatNumber}</span>
                      <span className="text-sm font-bold text-[#C96B3B]">{formatCurrency(seat.price)}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="rounded-xl bg-slate-50 p-4 text-sm font-semibold text-slate-500 text-center border border-dashed border-slate-200">
                  Bạn chưa chọn ghế nào.
                </p>
              )}
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5">
                <span className="text-sm font-bold text-slate-500">Tổng tiền</span>
                <span className="text-2xl font-black text-[#C96B3B]">{formatCurrency(totalPrice)}</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
              <h2 className="mb-4 text-lg font-bold text-[#0A2E6D]">Thông tin hành khách</h2>
              <div className="space-y-4">
                <label className="block">
                  <span className="mb-2 block text-sm font-bold text-slate-600">Họ tên</span>
                  <span className="relative block">
                    <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                    <input
                      name="customerName"
                      value={formData.customerName}
                      onChange={handleChange}
                      className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 font-bold text-slate-900 outline-none transition focus:border-[#0A2E6D] focus:bg-white focus:ring-4 focus:ring-[#0A2E6D]/10"
                      placeholder="Nguyễn Văn A"
                    />
                  </span>
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-bold text-slate-600">Số điện thoại</span>
                  <span className="relative block">
                    <Phone className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                    <input
                      name="customerPhone"
                      value={formData.customerPhone}
                      onChange={handleChange}
                      className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 font-bold text-slate-900 outline-none transition focus:border-[#0A2E6D] focus:bg-white focus:ring-4 focus:ring-[#0A2E6D]/10"
                      placeholder="0901234567"
                    />
                  </span>
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-bold text-slate-600">Email</span>
                  <span className="relative block">
                    <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                    <input
                      name="customerEmail"
                      value={formData.customerEmail}
                      onChange={handleChange}
                      className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 font-bold text-slate-900 outline-none transition focus:border-[#0A2E6D] focus:bg-white focus:ring-4 focus:ring-[#0A2E6D]/10"
                      placeholder="email@example.com"
                    />
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting || selectedSeatIds.length === 0}
                className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0A2E6D] px-5 py-4 text-sm font-bold text-white shadow-md transition hover:bg-[#082653] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none"
              >
                {submitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <CreditCard className="h-5 w-5" />}
                Đặt vé và thanh toán
              </button>
            </form>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default CustomerSeatSelectionPage;
