import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  Eye, 
  FileText,
  AlertCircle,
  CreditCard
} from 'lucide-react';
import paymentApi from '../../../api/paymentApi';
import { formatCurrency } from '../../../utils/formatters';

const PaymentListPage = () => {
  const navigate = useNavigate();
  const [payments, setPayments] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    size: 10,
    totalPages: 0,
    totalElements: 0
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Filter states: applied-filter pattern
  const [searchInput, setSearchInput] = useState('');
  const [filters, setFilters] = useState({
    keyword: '',
    bookingId: '',
    method: '',
    provider: '',
    status: '',
    createdDateFrom: '',
    createdDateTo: ''
  });

  useEffect(() => {
    fetchPayments();
  }, [filters, pagination.page]);

  const fetchPayments = async () => {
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

      // Format date fields safely to avoid timezone mismatches
      if (params.createdDateFrom) {
        params.createdDateFrom = `${params.createdDateFrom}T00:00:00`;
      }
      if (params.createdDateTo) {
        params.createdDateTo = `${params.createdDateTo}T23:59:59`;
      }

      const res = await paymentApi.getAllPayments(params);

      if (res && Array.isArray(res.content)) {
        setPayments(res.content);
        setPagination(prev => ({
          ...prev,
          totalPages: res.totalPages,
          totalElements: res.totalElements
        }));
      } else {
        setPayments([]);
        setPagination(prev => ({
          ...prev,
          totalPages: 0,
          totalElements: 0
        }));
      }
    } catch (err) {

      setError(err.message || 'Tải danh sách thanh toán thất bại');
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
      case 'PENDING':
        return <span className="px-2.5 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold">Chờ xử lý</span>;
      case 'SUCCESS':
        return <span className="px-2.5 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">Thành công</span>;
      case 'FAILED':
        return <span className="px-2.5 py-1 bg-red-100 text-red-800 rounded-full text-xs font-semibold">Thất bại</span>;
      case 'CANCELLED':
        return <span className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">Đã hủy</span>;
      default:
        return <span className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">{status}</span>;
    }
  };

  const renderMethodBadge = (method) => {
    switch (method) {
      case 'CASH':
        return <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-medium border border-indigo-100">Tiền mặt</span>;
      case 'BANK_TRANSFER':
        return <span className="px-2.5 py-1 bg-purple-50 text-purple-700 rounded-lg text-xs font-medium border border-purple-100">Chuyển khoản</span>;
      case 'VNPAY':
        return <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-lg text-xs font-medium border border-blue-100">VNPay</span>;
      default:
        return <span className="px-2.5 py-1 bg-gray-50 text-gray-600 rounded-lg text-xs font-medium border border-gray-100">{method}</span>;
    }
  };

  const renderProviderLabel = (provider) => {
    switch (provider) {
      case 'COUNTER':
        return 'Tại quầy';
      case 'VNPAY':
        return 'VNPay';
      default:
        return provider;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <CreditCard className="w-7 h-7 text-primary" />
            <span>Quản lý thanh toán</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Theo dõi, tra cứu lịch sử giao dịch và đối soát thanh toán đặt vé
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
              placeholder="Tìm theo mã thanh toán, mã booking, tên khách hàng, số điện thoại..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-sm"
            />
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 text-sm shadow-sm"
          >
            <Filter className="w-4 h-4" />
            <span>Tìm kiếm</span>
          </button>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mt-4 text-sm">
          <select
            name="method"
            value={filters.method}
            onChange={handleFilterChange}
            className="w-full p-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none"
          >
            <option value="">-- Phương thức --</option>
            <option value="CASH">Tiền mặt</option>
            <option value="BANK_TRANSFER">Chuyển khoản</option>
            <option value="VNPAY">VNPay</option>
          </select>

          <select
            name="provider"
            value={filters.provider}
            onChange={handleFilterChange}
            className="w-full p-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none"
          >
            <option value="">-- Nhà cung cấp --</option>
            <option value="COUNTER">Tại quầy</option>
            <option value="VNPAY">VNPay</option>
          </select>

          <select
            name="status"
            value={filters.status}
            onChange={handleFilterChange}
            className="w-full p-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none"
          >
            <option value="">-- Trạng thái --</option>
            <option value="PENDING">Chờ xử lý</option>
            <option value="SUCCESS">Thành công</option>
            <option value="FAILED">Thất bại</option>
            <option value="CANCELLED">Đã hủy</option>
          </select>

          <div className="flex flex-col">
            <input
              type="date"
              name="createdDateFrom"
              value={filters.createdDateFrom}
              onChange={handleFilterChange}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none text-gray-700"
              title="Từ ngày tạo"
            />
          </div>

          <div className="flex flex-col">
            <input
              type="date"
              name="createdDateTo"
              value={filters.createdDateTo}
              onChange={handleFilterChange}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none text-gray-700"
              title="Đến ngày tạo"
            />
          </div>
        </div>
      </div>

      {/* Main Ledger Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 text-sm">
              <tr>
                <th className="p-4 font-semibold">Mã thanh toán</th>
                <th className="p-4 font-semibold">Mã booking</th>
                <th className="p-4 font-semibold">Khách hàng</th>
                <th className="p-4 font-semibold text-right">Số tiền</th>
                <th className="p-4 font-semibold text-center">Phương thức</th>
                <th className="p-4 font-semibold text-center">Nhà cung cấp</th>
                <th className="p-4 font-semibold text-center">Trạng thái</th>
                <th className="p-4 font-semibold">Thời gian thanh toán</th>
                <th className="p-4 font-semibold text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-sm">
              {loading ? (
                // Skeleton loading state
                [...Array(5)].map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="p-4"><div className="h-4 bg-gray-200 rounded w-24"></div></td>
                    <td className="p-4"><div className="h-4 bg-gray-200 rounded w-20"></div></td>
                    <td className="p-4">
                      <div className="h-4 bg-gray-200 rounded w-28 mb-1"></div>
                      <div className="h-3 bg-gray-200 rounded w-20"></div>
                    </td>
                    <td className="p-4"><div className="h-4 bg-gray-200 rounded w-20 ml-auto"></div></td>
                    <td className="p-4 text-center"><div className="h-6 bg-gray-200 rounded-lg w-16 mx-auto"></div></td>
                    <td className="p-4 text-center"><div className="h-4 bg-gray-200 rounded w-16 mx-auto"></div></td>
                    <td className="p-4 text-center"><div className="h-6 bg-gray-200 rounded-full w-20 mx-auto"></div></td>
                    <td className="p-4"><div className="h-4 bg-gray-200 rounded w-32"></div></td>
                    <td className="p-4 text-center"><div className="w-8 h-8 bg-gray-200 rounded-lg mx-auto"></div></td>
                  </tr>
                ))
              ) : payments.length === 0 ? (
                <tr>
                  <td colSpan="9" className="p-8 text-center text-gray-500">
                    <div className="flex flex-col items-center justify-center">
                      <FileText className="w-12 h-12 text-gray-300 mb-2" />
                      <p>Không tìm thấy giao dịch thanh toán nào</p>
                    </div>
                  </td>
                </tr>
              ) : (
                payments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4 font-semibold text-gray-900">
                      {payment.code}
                    </td>
                    <td className="p-4">
                      <Link 
                        to={`/internal/admin/bookings/${payment.bookingId}`}
                        className="text-primary hover:underline font-medium"
                      >
                        {payment.bookingCode}
                      </Link>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-gray-900">{payment.customerName}</div>
                      <div className="text-xs text-gray-500">{payment.customerPhone || 'N/A'}</div>
                    </td>
                    <td className="p-4 text-right font-bold text-red-600">
                      {formatCurrency(payment.amount)}
                    </td>
                    <td className="p-4 text-center">
                      {renderMethodBadge(payment.method)}
                    </td>
                    <td className="p-4 text-center text-gray-700">
                      {renderProviderLabel(payment.provider)}
                    </td>
                    <td className="p-4 text-center">
                      {renderStatusBadge(payment.status)}
                    </td>
                    <td className="p-4 text-gray-600">
                      {payment.paidAt ? new Date(payment.paidAt).toLocaleString('vi-VN') : '-'}
                    </td>
                    <td className="p-4 text-center">
                      <button
                        onClick={() => navigate(`/internal/admin/payments/${payment.id}`)}
                        className="p-2 text-gray-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors inline-flex items-center justify-center"
                        title="Xem chi tiết thanh toán"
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

        {/* Pagination Section */}
        {!loading && payments.length > 0 && (
          <div className="p-4 border-t border-gray-200 flex items-center justify-between bg-gray-50 text-sm">
            <span className="text-gray-600">
              Hiển thị trang <span className="font-semibold text-gray-900">{pagination.page}</span> /{' '}
              <span className="font-semibold text-gray-900">{pagination.totalPages}</span>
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

export default PaymentListPage;
