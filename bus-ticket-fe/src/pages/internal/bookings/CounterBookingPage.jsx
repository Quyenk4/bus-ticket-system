import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  MapPin, 
  Bus, 
  Calendar, 
  User, 
  Phone, 
  Mail, 
  AlertCircle,
  CheckCircle2,
  FileText,
  Search,
  Clock,
  Sparkles
} from 'lucide-react';
import bookingApi from '../../../api/bookingApi';
import tripApi from '../../../api/tripApi';
import stationApi from '../../../api/stationApi';
import TripSeatSelector from '../../../components/internal/bookings/TripSeatSelector';
import { formatCurrency } from '../../../utils/formatters';

// Searchable Typeahead Dropdown for Bến xe
const SearchableStationSelect = ({ label, placeholder, stations, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef(null);

  useEffect(() => {
    if (value) {
      const selected = stations.find(s => s.id === value);
      if (selected) {
        setSearchTerm(`${selected.name} (${selected.province})`);
      }
    } else {
      setSearchTerm('');
    }
  }, [value, stations]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
        const selected = stations.find(s => s.id === value);
        if (selected) {
          setSearchTerm(`${selected.name} (${selected.province})`);
        } else {
          setSearchTerm('');
        }
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [value, stations]);

  const filteredStations = stations.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.province.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (station) => {
    onChange(station.id);
    setSearchTerm(`${station.name} (${station.province})`);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative flex-1 min-w-[200px]">
      <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-1.5">
        <MapPin className="w-4 h-4 text-primary" /> {label}
      </label>
      <div className="relative">
        <input
          type="text"
          placeholder={placeholder}
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setIsOpen(true);
            if (!e.target.value) {
              onChange('');
            }
          }}
          onFocus={() => setIsOpen(true)}
          className="w-full p-3 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm shadow-sm"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5 text-gray-400">
          {searchTerm && (
            <button
              type="button"
              className="p-1 hover:text-gray-600 rounded-full text-base font-bold transition-colors pointer-events-auto"
              onClick={(e) => {
                e.stopPropagation();
                onChange('');
                setSearchTerm('');
                setIsOpen(false);
              }}
            >
              &times;
            </button>
          )}
          <span className="text-xs">&#9662;</span>
        </div>
      </div>
      
      {isOpen && (
        <div className="absolute z-50 w-full mt-1.5 bg-white border border-gray-200 rounded-lg shadow-xl max-h-60 overflow-y-auto py-1">
          {filteredStations.length === 0 ? (
            <div className="px-4 py-3 text-sm text-gray-400 text-center italic">Không tìm thấy bến xe nào</div>
          ) : (
            filteredStations.map(station => (
              <button
                key={station.id}
                type="button"
                onClick={() => handleSelect(station)}
                className={`w-full text-left px-4 py-2.5 hover:bg-primary/5 hover:text-primary transition-colors flex flex-col ${
                  value === station.id ? 'bg-primary/5 text-primary font-semibold' : 'text-gray-700'
                }`}
              >
                <span className="text-sm font-medium">{station.name}</span>
                <span className="text-xs text-gray-400 font-normal mt-0.5">{station.province}</span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
};

const CounterBookingPage = () => {
  const navigate = useNavigate();

  // DOM Refs for Scrolling
  const seatSelectorRef = useRef(null);

  // Stations state
  const [stations, setStations] = useState([]);
  
  // Search parameters state
  const [searchParams, setSearchParams] = useState({
    departureStationId: '',
    arrivalStationId: '',
    departureDate: ''
  });
  
  // Trips state
  const [trips, setTrips] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  // Selection states
  const [selectedTripId, setSelectedTripId] = useState('');
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [seats, setSeats] = useState([]);
  const [selectedSeatIds, setSelectedSeatIds] = useState([]);
  
  // Customer details state
  const [customerInfo, setCustomerInfo] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    note: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Min date for search input is today
  const todayString = new Date().toISOString().split('T')[0];

  useEffect(() => {
    fetchStations();
    
    // Set default date to today
    setSearchParams(prev => ({ ...prev, departureDate: todayString }));
  }, []);

  useEffect(() => {
    if (selectedTripId) {
      const trip = trips.find(t => t.id === selectedTripId);
      setSelectedTrip(trip);
      fetchSeats(selectedTripId);
      setSelectedSeatIds([]);
    } else {
      setSelectedTrip(null);
      setSeats([]);
      setSelectedSeatIds([]);
    }
  }, [selectedTripId]);

  const fetchStations = async () => {
    try {
      const res = await stationApi.getAllStations({ size: 1000, active: true });
      if (res && Array.isArray(res.content)) {
        setStations(res.content);
      }
    } catch (err) {

    }
  };

  const handleSearchTrips = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!searchParams.departureStationId) {
      setError('Vui lòng chọn Điểm đi');
      return;
    }
    if (!searchParams.arrivalStationId) {
      setError('Vui lòng chọn Điểm đến');
      return;
    }
    if (searchParams.departureStationId === searchParams.arrivalStationId) {
      setError('Điểm đi và Điểm đến không được trùng nhau');
      return;
    }
    if (!searchParams.departureDate) {
      setError('Vui lòng chọn Ngày đi');
      return;
    }

    setIsSearching(true);
    setSelectedTripId(''); // Reset selection
    
    try {
      const departureDateFrom = `${searchParams.departureDate}T00:00:00`;
      const departureDateTo = `${searchParams.departureDate}T23:59:59`;

      const params = {
        size: 1000,
        active: true,
        status: 'SCHEDULED',
        departureStationId: searchParams.departureStationId,
        arrivalStationId: searchParams.arrivalStationId,
        departureDateFrom,
        departureDateTo
      };

      const res = await tripApi.getAllTrips(params);
      
      if (res && Array.isArray(res.content)) {
        setTrips(res.content);
        setHasSearched(true);
      }
    } catch (err) {

      const backendMessage = err.response?.data?.message || 
                            err.response?.data?.error ||
                            (typeof err.response?.data?.errors === 'string' ? err.response?.data?.errors : JSON.stringify(err.response?.data?.errors)) ||
                            err.response?.data?.data ||
                            err.message || 
                            'Lỗi khi tìm kiếm chuyến xe. Vui lòng thử lại.';
      setError(backendMessage);
    } finally {
      setIsSearching(false);
    }
  };

  const fetchSeats = async (tripId) => {
    try {
      const res = await tripApi.getTripSeats(tripId);
      if (Array.isArray(res)) {
        setSeats(res);
      }
    } catch (err) {
      setError('Lỗi khi tải sơ đồ ghế của chuyến.');
    }
  };

  const handleSelectTrip = (tripId) => {
    setSelectedTripId(tripId);
    // Smooth scroll down to Step 3 (Seat selector) after brief delay
    setTimeout(() => {
      seatSelectorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  const handleSeatToggle = (seat) => {
    setSelectedSeatIds(prev => {
      if (prev.includes(seat.id)) {
        return prev.filter(id => id !== seat.id);
      } else {
        return [...prev, seat.id];
      }
    });
  };

  const handleCustomerInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitBooking = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!selectedTripId) {
      setError('Vui lòng chọn chuyến xe trước');
      return;
    }
    if (selectedSeatIds.length === 0) {
      setError('Vui lòng chọn ít nhất một ghế');
      return;
    }
    if (!customerInfo.customerName.trim()) {
      setError('Vui lòng nhập họ tên khách hàng');
      return;
    }
    if (customerInfo.customerPhone) {
      const phoneRegex = /^(0|\+84)[3|5|7|8|9][0-9]{8}$/;
      if (!phoneRegex.test(customerInfo.customerPhone)) {
        setError('Số điện thoại không hợp lệ (Vui lòng nhập định dạng Việt Nam gồm 10 chữ số)');
        return;
      }
    }

    setLoading(true);
    try {
      const payload = {
        tripId: selectedTripId,
        tripSeatIds: selectedSeatIds,
        customerName: customerInfo.customerName,
        customerPhone: customerInfo.customerPhone || null,
        customerEmail: customerInfo.customerEmail || null,
        bookingType: "COUNTER",
        note: customerInfo.note || null
      };

      const res = await bookingApi.createBooking(payload);
      if (res && res.id) {
        navigate(`/internal/admin/bookings/${res.id}`);
      }
    } catch (err) {
      const errorCode = err.response?.data?.code;
      if (errorCode === 'SEAT_NOT_AVAILABLE') {
        setError('Ghế vừa được người khác giữ hoặc đặt.');
        // Reload seat map
        fetchSeats(selectedTripId);
        // Clear selected seats as requested
        setSelectedSeatIds([]);
      } else {
        setError(err.response?.data?.message || 'Tạo booking thất bại. Vui lòng thử lại.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Summary calculations
  const ticketPrice = selectedTrip ? selectedTrip.ticketPrice : 0;
  const quantity = selectedSeatIds.length;
  const totalAmount = ticketPrice * quantity;

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      {/* Page Header */}
      <div className="flex items-center gap-4 border-b border-gray-100 pb-4">
        <button 
          onClick={() => navigate('/internal/admin/bookings')}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors flex items-center justify-center"
          title="Quay lại"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2">
            Tạo Booking Tại Quầy
            <Sparkles className="w-5 h-5 text-primary" />
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Giao diện bán vé và đặt ghế trực tiếp cho nhân viên tại quầy
          </p>
        </div>
      </div>

      {error && (
        <div className="bg-rose-50 text-rose-700 p-4 rounded-xl flex items-start gap-3 border border-rose-100 animate-pulse">
          <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
          <span className="font-semibold text-sm">{error}</span>
        </div>
      )}

      {/* STEP 1: Tìm chuyến xe */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200/80">
        <h2 className="text-lg font-extrabold text-gray-900 mb-6 flex items-center gap-3">
          <span className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">STEP 1</span>
          Tìm chuyến xe phù hợp
        </h2>
        
        <form onSubmit={handleSearchTrips} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
          <SearchableStationSelect
            label="Điểm đi"
            placeholder="Tìm bến xe đi..."
            stations={stations}
            value={searchParams.departureStationId}
            onChange={(val) => setSearchParams(prev => ({ ...prev, departureStationId: val }))}
          />
          
          <SearchableStationSelect
            label="Điểm đến"
            placeholder="Tìm bến xe đến..."
            stations={stations}
            value={searchParams.arrivalStationId}
            onChange={(val) => setSearchParams(prev => ({ ...prev, arrivalStationId: val }))}
          />

          <div className="flex flex-col md:flex-row gap-4 items-end flex-1">
            <div className="flex-1 w-full">
              <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-primary" /> Ngày đi
              </label>
              <input
                type="date"
                min={todayString}
                value={searchParams.departureDate}
                onChange={(e) => setSearchParams(prev => ({ ...prev, departureDate: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm shadow-sm"
              />
            </div>
            <button
              type="submit"
              disabled={isSearching}
              className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-bold text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed h-[46px] w-full md:w-auto"
            >
              {isSearching ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <Search className="w-5 h-5" />
              )}
              <span>Tìm chuyến</span>
            </button>
          </div>
        </form>
      </div>

      {/* STEP 2: Danh sách chuyến xe */}
      {hasSearched && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200/80">
          <h2 className="text-lg font-extrabold text-gray-900 mb-6 flex items-center gap-3">
            <span className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">STEP 2</span>
            Danh sách chuyến xe phù hợp
          </h2>
          
          {trips.length === 0 ? (
            <div className="text-center py-12 text-gray-400 border border-dashed border-gray-200 rounded-xl bg-gray-50/50">
              <Bus className="w-16 h-16 text-gray-300 mx-auto mb-3" />
              <p className="font-bold text-base text-gray-500">Không tìm thấy chuyến phù hợp</p>
              <p className="text-xs mt-1">Vui lòng chọn ngày khác hoặc thử thay đổi chặng đường đi.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {trips.map(trip => {
                const isSelected = selectedTripId === trip.id;
                return (
                  <div 
                    key={trip.id} 
                    className={`border rounded-xl p-5 bg-white transition-all duration-200 ${
                      isSelected ? 'border-primary ring-2 ring-primary/10 bg-primary/5 shadow-md' : 'border-gray-200 hover:border-primary/40 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div className="space-y-3 flex-1">
                        <div className="flex items-center gap-3">
                          <span className="text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-full font-semibold uppercase tracking-wider">{trip.code}</span>
                          <span className="font-bold text-gray-900 text-lg">{trip.routeName}</span>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-6 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-gray-400" />
                            <div>
                              <span className="text-gray-500 text-xs block">Thời gian khởi hành / dự kiến đến</span>
                              <strong className="text-gray-800">
                                {new Date(trip.departureTime).toLocaleTimeString('vi-VN', {hour: '2-digit', minute:'2-digit'})} 
                                <span className="mx-1 text-gray-400">&rarr;</span>
                                {new Date(trip.estimatedArrivalTime).toLocaleTimeString('vi-VN', {hour: '2-digit', minute:'2-digit'})}
                              </strong>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <Bus className="w-4 h-4 text-gray-400" />
                            <div>
                              <span className="text-gray-500 text-xs block">Loại xe & Biển số</span>
                              <strong className="text-gray-800">{trip.busTypeLabel || 'Xe giường nằm'}</strong>
                              <span className="text-gray-400 text-xs block font-mono">{trip.licensePlate}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-gray-400" />
                            <div>
                              <span className="text-gray-500 text-xs block">Trạng thái ghế</span>
                              <strong className="text-gray-800">Còn {trip.availableSeats}/{trip.totalSeats} ghế trống</strong>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-end gap-2 min-w-[150px] w-full md:w-auto border-t md:border-t-0 pt-3 md:pt-0 mt-3 md:mt-0">
                        <span className="text-gray-400 text-xs">Giá vé một ghế</span>
                        <div className="text-2xl font-black text-rose-600">
                          {formatCurrency(trip.ticketPrice)}
                        </div>
                        {isSelected ? (
                          <div className="flex items-center gap-1.5 text-emerald-600 font-bold px-4 py-2 bg-emerald-50 rounded-lg text-sm">
                            <CheckCircle2 className="w-4 h-4" />
                            Đã chọn
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleSelectTrip(trip.id)}
                            className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-all shadow-sm hover:shadow-md w-full"
                          >
                            Chọn chuyến
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {selectedTripId && (
        <form onSubmit={handleSubmitBooking} className="space-y-8">
          
          {/* STEP 3: Chọn ghế */}
          <div ref={seatSelectorRef} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200/80 scroll-mt-6">
            <h2 className="text-lg font-extrabold text-gray-900 mb-6 flex items-center gap-3">
              <span className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">STEP 3</span>
              Chọn vị trí ghế ngồi
            </h2>
            
            <TripSeatSelector 
              seats={seats} 
              selectedSeatIds={selectedSeatIds} 
              onSeatToggle={handleSeatToggle} 
            />
          </div>

          {/* STEP 4: Thông tin hành khách */}
          {selectedSeatIds.length > 0 && (
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200/80">
              <h2 className="text-lg font-extrabold text-gray-900 mb-6 flex items-center gap-3">
                <span className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">STEP 4</span>
                Thông tin hành khách tại quầy
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-1.5">
                    <User className="w-4 h-4 text-primary" /> Họ tên khách hàng <span className="text-red-500 font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    name="customerName"
                    value={customerInfo.customerName}
                    onChange={handleCustomerInputChange}
                    required
                    placeholder="Nhập tên khách hàng"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm shadow-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-1.5">
                    <Phone className="w-4 h-4 text-primary" /> Số điện thoại hành khách
                  </label>
                  <input
                    type="tel"
                    name="customerPhone"
                    value={customerInfo.customerPhone}
                    onChange={handleCustomerInputChange}
                    placeholder="Nhập số điện thoại (Tùy chọn)"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm shadow-sm"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-1.5">
                    <Mail className="w-4 h-4 text-primary" /> Địa chỉ Email
                  </label>
                  <input
                    type="email"
                    name="customerEmail"
                    value={customerInfo.customerEmail}
                    onChange={handleCustomerInputChange}
                    placeholder="Nhập địa chỉ email liên hệ (Tùy chọn)"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm shadow-sm"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-primary" /> Ghi chú đặt vé
                  </label>
                  <textarea
                    name="note"
                    value={customerInfo.note}
                    onChange={handleCustomerInputChange}
                    rows="3"
                    placeholder="Nhập yêu cầu đặc biệt của khách hàng (Tùy chọn)"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm shadow-sm"
                  ></textarea>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: Tóm tắt & Tạo booking */}
          {selectedSeatIds.length > 0 && (
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200/80">
              <h2 className="text-lg font-extrabold text-gray-900 mb-6 flex items-center gap-3">
                <span className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">STEP 5</span>
                Tóm tắt và thanh toán đặt chỗ
              </h2>
              
              <div className="bg-gray-50/80 border border-gray-150 p-6 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex gap-6 items-center flex-wrap">
                  <div className="text-center px-6 border-r border-gray-200">
                    <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">Số lượng ghế</div>
                    <div className="text-3xl font-black text-gray-900">{quantity}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-2">Vị trí ghế đã chọn:</div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedSeatIds.map(id => {
                        const seat = seats.find(s => s.id === id);
                        return seat ? (
                          <span key={id} className="bg-primary/10 text-primary px-3 py-1 rounded-lg text-xs font-extrabold shadow-sm border border-primary/20">
                            {seat.seatNumber}
                          </span>
                        ) : null;
                      })}
                    </div>
                  </div>
                </div>
                <div className="text-left md:text-right w-full md:w-auto">
                  <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Tạm tính tại quầy</div>
                  <div className="text-3xl font-black text-rose-600 mt-1">{formatCurrency(totalAmount)}</div>
                  <div className="text-xs text-gray-400 mt-1.5 italic">Đã bao gồm VAT và bảo hiểm dịch vụ.</div>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3.5">
                <button
                  type="button"
                  onClick={() => navigate('/internal/admin/bookings')}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-bold hover:bg-gray-50 transition-colors text-sm"
                  disabled={loading}
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-lg font-bold text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  disabled={loading}
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <CheckCircle2 className="w-5 h-5" />
                  )}
                  <span>Tạo Booking Tại Quầy</span>
                </button>
              </div>
            </div>
          )}

        </form>
      )}
    </div>
  );
};

export default CounterBookingPage;
