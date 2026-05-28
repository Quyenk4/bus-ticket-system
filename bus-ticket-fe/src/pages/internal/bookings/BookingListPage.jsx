import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  Filter, 
  Eye, 
  FileText,
  AlertCircle
} from 'lucide-react';
import bookingApi from '../../../api/bookingApi';
import tripApi from '../../../api/tripApi';
import { formatCurrency } from '../../../utils/formatters';

const BookingListPage = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [trips, setTrips] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    size: 10,
    totalPages: 0,
    totalElements: 0
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Filter states
  const [searchInput, setSearchInput] = useState('');
  const [filters, setFilters] = useState({
    keyword: '',
    tripId: '',
    status: '',
    bookingType: '',
    customerPhone: '',
    createdDateFrom: '',
    createdDateTo: ''
  });

  useEffect(() => {
    fetchTrips();
  }, []);

  useEffect(() => {
    fetchBookings();
  }, [filters, pagination.page]);

  const fetchTrips = async () => {
    try {
      const res = await tripApi.getAllTrips({ size: 1000, active: true });
      if (res && Array.isArray(res.content)) {
        setTrips(res.content);
      }
    } catch (err) {

    }
  };

  const fetchBookings = async () => {
    setLoading(true);
    setError('');
    try {
      const params = {
        page: pagination.page - 1,
        size: pagination.size,
        ...filters
      };
      
      // Clean up empty params
      Object.keys(params).forEach(key => {
        if (params[key] === '' || params[key] === null) {
          delete params[key];
        }
      });

      // Format dates if present to ISO strings (or whatever BE expects)
      // Assuming BE expects yyyy-MM-dd'T'HH:mm:ss but for dates only it might be sufficient
      // Adjusting Date strings to BE format
      if (params.createdDateFrom) {
        params.createdDateFrom = new Date(params.createdDateFrom).toISOString();
      }
      if (params.createdDateTo) {
        const toDate = new Date(params.createdDateTo);
        toDate.setHours(23, 59, 59, 999);
        params.createdDateTo = toDate.toISOString();
      }

      const res = await bookingApi.getAllBookings(params);
      
      if (res && Array.isArray(res.content)) {
        setBookings(res.content);
        setPagination(prev => ({
          ...prev,
          totalPages: res.totalPages,
          totalElements: res.totalElements
        }));
      }
    } catch (err) {

      const errData = err.response?.data;
      let detailedMsg = '';
      if (errData) {
        if (errData.message) {
          detailedMsg = errData.message;
        } else if (errData.errors) {
          detailedMsg = typeof errData.errors === 'string' ? errData.errors : JSON.stringify(errData.errors);
        } else if (errData.data) {
          detailedMsg = typeof errData.data === 'string' ? errData.data : JSON.stringify(errData.data);
        } else if (errData.error) {
          detailedMsg = errData.error;
        }
      }
      setError(detailedMsg || err.message || 'Tải danh sách booking thất bại');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setFilters(prev => ({
      ...prev,
      keyword: searchInput
    }));
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const renderStatusBadge = (status) => {
    switch (status) {
      case 'PENDING_PAYMENT':
        return <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium">Chờ thanh toán</span>;
      case 'PAID':
        return <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Đã thanh toán</span>;
      case 'CANCELLED':
        return <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">Đã hủy</span>;
      case 'EXPIRED':
        return <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">Đã hết hạn</span>;
      default:
        return <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">{status}</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Quản lý Đặt vé</h1>
          <p className="text-sm text-gray-500 mt-1">
            Quản lý các lượt đặt vé, giữ chỗ và vé tại quầy
          </p>
        </div>
        <Link
          to="/internal/admin/bookings/counter/new"
          className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
          <span>Tạo Booking / Bán vé</span>
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-start gap-3">
          <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <form onSubmit={handleSearch} className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Tìm theo mã booking, tên khách, số điện thoại, mã chuyến..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
            />
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
          <button
            type="submit"
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
          >
            <Filter className="w-4 h-4" />
            <span>Tìm kiếm</span>
          </button>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
          <select
            name="tripId"
            value={filters.tripId}
            onChange={handleFilterChange}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            <option value="">-- Tất cả chuyến xe --</option>
            {trips.map(trip => (
              <option key={trip.id} value={trip.id}>
                {trip.code} - {trip.routeName}
              </option>
            ))}
          </select>

          <select
            name="status"
            value={filters.status}
            onChange={handleFilterChange}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            <option value="">-- Trạng thái --</option>
            <option value="PENDING_PAYMENT">Chờ thanh toán</option>
            <option value="PAID">Đã thanh toán</option>
            <option value="CANCELLED">Đã hủy</option>
            <option value="EXPIRED">Đã hết hạn</option>
          </select>

          <select
            name="bookingType"
            value={filters.bookingType}
            onChange={handleFilterChange}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            <option value="">-- Loại Booking --</option>
            <option value="ONLINE">Online</option>
            <option value="COUNTER">Tại quầy</option>
          </select>

          <input
            type="date"
            name="createdDateFrom"
            value={filters.createdDateFrom}
            onChange={handleFilterChange}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
            title="Từ ngày"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 text-sm">
              <tr>
                <th className="p-4 font-semibold">Mã booking</th>
                <th className="p-4 font-semibold">Khách hàng</th>
                <th className="p-4 font-semibold">Chuyến xe</th>
                <th className="p-4 font-semibold">Ghế</th>
                <th className="p-4 font-semibold">Tổng tiền</th>
                <th className="p-4 font-semibold">Loại</th>
                <th className="p-4 font-semibold">Trạng thái</th>
                <th className="p-4 font-semibold text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan="8" className="p-8 text-center text-gray-500">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                      <span>Đang tải dữ liệu...</span>
                    </div>
                  </td>
                </tr>
              ) : bookings.length === 0 ? (
                <tr>
                  <td colSpan="8" className="p-8 text-center text-gray-500">
                    <div className="flex flex-col items-center justify-center">
                      <FileText className="w-12 h-12 text-gray-300 mb-2" />
                      <p>Không tìm thấy booking nào</p>
                    </div>
                  </td>
                </tr>
              ) : (
                bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <span className="font-medium text-gray-900">{booking.code}</span>
                      <div className="text-xs text-gray-500 mt-0.5">
                        {new Date(booking.createdAt).toLocaleString('vi-VN')}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-gray-900">{booking.customerName}</div>
                      <div className="text-sm text-gray-500">{booking.customerPhone || 'N/A'}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-gray-900">{booking.tripCode}</div>
                      <div className="text-sm text-gray-500 line-clamp-1" title={booking.routeName}>
                        {booking.routeName}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm text-gray-900 flex flex-wrap gap-1 max-w-[150px]">
                        {booking.seats?.map(s => (
                          <span key={s.id} className="bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded text-xs">
                            {s.seatNumber}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="font-medium text-red-600">{formatCurrency(booking.totalAmount)}</span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-gray-600">{booking.bookingTypeLabel}</span>
                    </td>
                    <td className="p-4">
                      {renderStatusBadge(booking.status)}
                    </td>
                    <td className="p-4 text-center">
                      <button
                        onClick={() => navigate(`/internal/admin/bookings/${booking.id}`)}
                        className="p-2 text-gray-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors inline-flex items-center justify-center"
                        title="Xem chi tiết"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!loading && bookings.length > 0 && (
          <div className="p-4 border-t border-gray-200 flex items-center justify-between bg-gray-50">
            <span className="text-sm text-gray-600">
              Hiển thị trang <span className="font-medium text-gray-900">{pagination.page}</span> /{' '}
              <span className="font-medium text-gray-900">{pagination.totalPages}</span>
              {' '} (Tổng {pagination.totalElements} bản ghi)
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => setPagination(p => ({ ...p, page: p.page - 1 }))}
                disabled={pagination.page <= 1}
                className="px-3 py-1 border border-gray-300 rounded-md bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Trước
              </button>
              <button
                onClick={() => setPagination(p => ({ ...p, page: p.page + 1 }))}
                disabled={pagination.page >= pagination.totalPages}
                className="px-3 py-1 border border-gray-300 rounded-md bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Sau
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingListPage;
