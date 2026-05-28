import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  Eye, 
  Ticket,
  AlertCircle,
  Calendar,
  User,
  Phone,
  MapPin,
  Clock
} from 'lucide-react';
import ticketApi from '../../../api/ticketApi';
import { formatCurrency } from '../../../utils/formatters';

const TicketListPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // Initial bookingId from URL search param if navigating from payment/booking detail
  const initialBookingId = searchParams.get('bookingId') || '';

  const [tickets, setTickets] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    size: 10,
    totalPages: 0,
    totalElements: 0
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Applied-filter states
  const [searchInput, setSearchInput] = useState('');
  const [filters, setFilters] = useState({
    keyword: '',
    bookingId: initialBookingId,
    tripId: '',
    status: '',
    customerPhone: '',
    departureDateFrom: '',
    departureDateTo: ''
  });

  useEffect(() => {
    fetchTickets();
  }, [filters, pagination.page]);

  const fetchTickets = async () => {
    setLoading(true);
    setError('');
    try {
      const params = {
        page: pagination.page - 1,
        size: pagination.size,
        ...filters
      };

      // Clean empty parameters
      Object.keys(params).forEach(key => {
        if (params[key] === '' || params[key] === null) {
          delete params[key];
        }
      });

      // Format date parameters safely to avoid timezone discrepancies
      if (params.departureDateFrom) {
        params.departureDateFrom = `${params.departureDateFrom}T00:00:00`;
      }
      if (params.departureDateTo) {
        params.departureDateTo = `${params.departureDateTo}T23:59:59`;
      }

      const res = await ticketApi.getAllTickets(params);

      if (res && Array.isArray(res.content)) {
        setTickets(res.content);
        setPagination(prev => ({
          ...prev,
          totalPages: res.totalPages,
          totalElements: res.totalElements
        }));
      } else {
        setTickets([]);
        setPagination(prev => ({
          ...prev,
          totalPages: 0,
          totalElements: 0
        }));
      }
    } catch (err) {

      setError(err.message || 'Tải danh sách vé thất bại');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setFilters(prev => ({
      ...prev,
      keyword: searchInput.trim()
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
      case 'ISSUED':
        return <span className="px-2.5 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">Đã phát hành</span>;
      case 'CHECKED_IN':
        return <span className="px-2.5 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">Đã check-in</span>;
      case 'CANCELLED':
        return <span className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">Đã hủy</span>;
      default:
        return <span className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">{status}</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Ticket className="w-7 h-7 text-primary" />
            <span>Quản lý vé</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Tra cứu, kiểm tra check-in, hủy vé và in vé xe điện tử cho hành khách
          </p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-start gap-3">
          <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Search & Filters */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <form onSubmit={handleSearch} className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Tìm mã vé, booking, hành khách, ghế..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              disabled={loading}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-sm disabled:bg-gray-50 disabled:cursor-not-allowed"
            />
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 text-sm shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Filter className="w-4 h-4" />
            <span>Tìm kiếm</span>
          </button>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mt-4 text-sm">
          <select
            name="status"
            value={filters.status}
            onChange={handleFilterChange}
            disabled={loading}
            className="w-full p-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none disabled:bg-gray-50"
          >
            <option value="">-- Trạng thái --</option>
            <option value="ISSUED">Đã phát hành</option>
            <option value="CHECKED_IN">Đã check-in</option>
            <option value="CANCELLED">Đã hủy</option>
          </select>

          <input
            type="text"
            name="bookingId"
            placeholder="Mã UUID Booking"
            value={filters.bookingId}
            onChange={handleFilterChange}
            disabled={loading}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none disabled:bg-gray-50 text-sm"
          />

          <input
            type="text"
            name="customerPhone"
            placeholder="Số điện thoại khách..."
            value={filters.customerPhone}
            onChange={handleFilterChange}
            disabled={loading}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none disabled:bg-gray-50 text-sm"
          />

          <div className="flex flex-col">
            <input
              type="date"
              name="departureDateFrom"
              value={filters.departureDateFrom}
              onChange={handleFilterChange}
              disabled={loading}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none disabled:bg-gray-50 text-gray-700 text-sm"
              title="Khởi hành từ ngày"
            />
          </div>

          <div className="flex flex-col">
            <input
              type="date"
              name="departureDateTo"
              value={filters.departureDateTo}
              onChange={handleFilterChange}
              disabled={loading}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none disabled:bg-gray-50 text-gray-700 text-sm"
              title="Khởi hành đến ngày"
            />
          </div>
        </div>
      </div>

      {/* Tickets Table Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-500">
            <thead className="bg-gray-50 text-gray-700 border-b border-gray-200">
              <tr>
                <th className="p-4 font-semibold">Mã vé</th>
                <th className="p-4 font-semibold">Mã booking</th>
                <th className="p-4 font-semibold">Hành khách</th>
                <th className="p-4 font-semibold">Số điện thoại</th>
                <th className="p-4 font-semibold">Tuyến đường</th>
                <th className="p-4 font-semibold">Chuyến xe</th>
                <th className="p-4 font-semibold text-center">Ghế</th>
                <th className="p-4 font-semibold text-right">Giá vé</th>
                <th className="p-4 font-semibold text-center">Trạng thái</th>
                <th className="p-4 font-semibold">Giờ khởi hành</th>
                <th className="p-4 font-semibold text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-900">
              {loading ? (
                // Skeleton loading rows
                [...Array(5)].map((_, idx) => (
                  <tr key={idx} className="animate-pulse">
                    <td className="p-4"><div className="h-4 bg-gray-200 rounded w-20"></div></td>
                    <td className="p-4"><div className="h-4 bg-gray-200 rounded w-20"></div></td>
                    <td className="p-4"><div className="h-4 bg-gray-200 rounded w-24"></div></td>
                    <td className="p-4"><div className="h-4 bg-gray-200 rounded w-20"></div></td>
                    <td className="p-4"><div className="h-4 bg-gray-200 rounded w-32"></div></td>
                    <td className="p-4"><div className="h-4 bg-gray-200 rounded w-16"></div></td>
                    <td className="p-4"><div className="h-4 bg-gray-200 rounded w-8 mx-auto"></div></td>
                    <td className="p-4"><div className="h-4 bg-gray-200 rounded w-16 ml-auto"></div></td>
                    <td className="p-4"><div className="h-6 bg-gray-200 rounded-full w-20 mx-auto"></div></td>
                    <td className="p-4"><div className="h-4 bg-gray-200 rounded w-24"></div></td>
                    <td className="p-4 text-center"><div className="h-8 bg-gray-200 rounded-lg w-16 mx-auto"></div></td>
                  </tr>
                ))
              ) : tickets.length === 0 ? (
                <tr>
                  <td colSpan="11" className="p-8 text-center text-gray-500 font-medium bg-gray-50/50">
                    <div className="flex flex-col items-center justify-center gap-2 py-4">
                      <Ticket className="w-10 h-10 text-gray-300" />
                      <span>Chưa có vé nào</span>
                    </div>
                  </td>
                </tr>
              ) : (
                tickets.map((ticket) => (
                  <tr key={ticket.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="p-4 font-mono font-bold text-primary">{ticket.code}</td>
                    <td className="p-4">
                      <Link 
                        to={`/internal/admin/bookings/${ticket.bookingId}`}
                        className="font-mono text-gray-600 hover:text-primary hover:underline"
                      >
                        {ticket.bookingCode}
                      </Link>
                    </td>
                    <td className="p-4 font-medium">{ticket.passengerName}</td>
                    <td className="p-4 text-gray-500">{ticket.passengerPhone || 'N/A'}</td>
                    <td className="p-4 font-medium text-xs max-w-[200px] truncate" title={ticket.routeName}>
                      {ticket.routeName}
                    </td>
                    <td className="p-4 font-mono text-xs">{ticket.tripCode}</td>
                    <td className="p-4 text-center">
                      <span className="inline-block bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-bold text-xs">
                        {ticket.seatNumber}
                      </span>
                    </td>
                    <td className="p-4 text-right font-bold text-red-600">
                      {formatCurrency(ticket.price)}
                    </td>
                    <td className="p-4 text-center">
                      {renderStatusBadge(ticket.status)}
                    </td>
                    <td className="p-4 text-xs">
                      {new Date(ticket.departureTime).toLocaleString('vi-VN')}
                    </td>
                    <td className="p-4 text-center">
                      <Link
                        to={`/internal/admin/tickets/${ticket.id}`}
                        className="inline-flex items-center gap-1 bg-gray-100 hover:bg-primary hover:text-white text-gray-700 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shadow-sm"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Xem</span>
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Section */}
        {pagination.totalPages > 1 && (
          <div className="bg-gray-50 px-4 py-3 border-t border-gray-200 flex items-center justify-between">
            <div className="text-xs text-gray-500 font-medium">
              Hiển thị <span className="font-semibold">{tickets.length}</span> / <span className="font-semibold">{pagination.totalElements}</span> vé xe
            </div>
            <div className="flex items-center gap-2">
              <button
                disabled={pagination.page <= 1 || loading}
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                className="px-3 py-1 bg-white hover:bg-gray-100 border border-gray-300 rounded text-xs font-semibold text-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
              >
                Trước
              </button>
              <span className="text-xs text-gray-600 font-medium px-2">
                Trang <span className="font-bold text-gray-800">{pagination.page}</span> / <span className="font-bold text-gray-800">{pagination.totalPages}</span>
              </span>
              <button
                disabled={pagination.page >= pagination.totalPages || loading}
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                className="px-3 py-1 bg-white hover:bg-gray-100 border border-gray-300 rounded text-xs font-semibold text-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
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

export default TicketListPage;
